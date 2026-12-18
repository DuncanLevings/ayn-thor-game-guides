// Markdown → HTML for content packs, with this project's directives.
// See docs/agents/content-schema.md for the directive reference.
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkDirective from 'remark-directive';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { visit, SKIP } from 'unist-util-visit';
import { toString } from 'mdast-util-to-string';
import type { Root, RootContent, Parent, Link, Image, Heading, Text } from 'mdast';

export interface LinkRef {
  kind: 'db' | 'step' | 'hb';
  target: string; // db:"<db>/<entry>", step:"<id>", hb:"<topic>#<anchor>"
}

export interface RenderContext {
  gameId: string;
  file: string;
  spoilerPrefix: string;
  errors: string[];
  links: LinkRef[];
  skipnotes: string[];
  whens: string[];
  images: string[];
  videos: string[];
  callouts: string[];
  /** ::matchup chart ids used; checked against game.json matchups. */
  matchups: string[];
  /** Help-ladder tiers (:::threats / :::plan) found, in order. Only allowed in steps. */
  tiers: string[];
  inStep: boolean;
  spoilerCount: number;
  /** In a copy of a repeated phase: resolves pass: terms (true = always, false = never, else the mod-only rest). */
  resolveWhen?: (when: string) => string | boolean;
  /** In a copy of a repeated phase: bare step ids resolve to this pass's copy. */
  resolveStep?: (id: string) => string;
}

/** Help ladder for tough fights: prep is the step body, these tiers are hidden until revealed or the help level allows. */
export const HELP_TIERS = ['threats', 'plan'] as const;
const TIER_LABEL: Record<string, string> = { threats: 'Threats', plan: 'Full plan' };

const parser = unified().use(remarkParse).use(remarkGfm).use(remarkDirective);
const KNOWN_TEXT = new Set(['spoiler']);
const KNOWN_LEAF = new Set(['skipnote', 'callout', 'video', 'matchup']);
const KNOWN_CONTAINER = new Set(['variant', 'step', ...HELP_TIERS]);
const CALLOUT_TYPES = new Set(['tip', 'warn', 'missable', 'danger']);

export function parseMarkdown(src: string): Root {
  return parser.parse(src) as Root;
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

type AnyNode = RootContent & { data?: Record<string, unknown>; attributes?: Record<string, string>; name?: string; children?: AnyNode[] };

/** Mutates the tree: turns directives/links/images into hast-ready nodes. */
function transform(tree: Root, ctx: RenderContext): void {
  visit(tree, (node, index, parent) => {
    const n = node as AnyNode;
    const attrs = n.attributes ?? {};

    if (n.type === 'textDirective') {
      if (!KNOWN_TEXT.has(n.name!)) {
        // Not a directive, e.g. "HP:MP" — restore as literal text.
        const label = n.children?.length ? `[${toString(n as never)}]` : '';
        const restored: Text = { type: 'text', value: `:${n.name}${label}` };
        (parent as Parent).children.splice(index!, 1, restored);
        return SKIP;
      }
      const id = `${ctx.spoilerPrefix}:${ctx.spoilerCount++}`;
      n.data = { hName: 'span', hProperties: { className: ['spoiler'], 'data-sp': id, role: 'button', tabIndex: 0 } };
      return;
    }

    if (n.type === 'leafDirective') {
      if (n.name === 'area') {
        ctx.errors.push(`${ctx.file}: ::area only goes in a phase file, on its own line between steps`);
        return;
      }
      if (!KNOWN_LEAF.has(n.name!)) {
        ctx.errors.push(`${ctx.file}: unknown directive ::${n.name}`);
        return;
      }
      if (n.name === 'skipnote') {
        const of = attrs.of && ctx.resolveStep ? ctx.resolveStep(attrs.of) : attrs.of;
        if (!of) ctx.errors.push(`${ctx.file}: ::skipnote missing of=`);
        else ctx.skipnotes.push(of);
        n.data = { hName: 'div', hProperties: { className: ['skipnote'], 'data-of': of ?? '', hidden: true } };
      } else if (n.name === 'callout') {
        const type = attrs.type ?? 'tip';
        if (!CALLOUT_TYPES.has(type)) ctx.errors.push(`${ctx.file}: callout type "${type}" invalid`);
        ctx.callouts.push(type);
        n.data = { hName: 'div', hProperties: { className: ['callout', `callout-${type}`] } };
      } else if (n.name === 'matchup') {
        if (!attrs.id) ctx.errors.push(`${ctx.file}: ::matchup missing id=`);
        ctx.matchups.push(attrs.id ?? '');
        n.data = { hName: 'div', hProperties: { className: ['matchup'], 'data-matchup': attrs.id ?? '' } };
      } else if (n.name === 'video') {
        const url = attrs.url ?? '';
        if (!/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(url)) ctx.errors.push(`${ctx.file}: ::video url must be a YouTube https URL (${url})`);
        ctx.videos.push(url);
        const title = attrs.title ?? 'Video';
        const meta = [attrs.creator, attrs.length].filter(Boolean).join(' · ');
        n.data = {
          hName: 'a',
          hProperties: { className: ['video'], href: url, target: '_blank', rel: ['noopener', 'noreferrer'] },
          hChildren: [
            { type: 'element', tagName: 'span', properties: { className: ['video-title'] }, children: [{ type: 'text', value: title }] },
            { type: 'element', tagName: 'span', properties: { className: ['video-meta'] }, children: [{ type: 'text', value: meta }] },
          ],
        };
      }
      return;
    }

    if (n.type === 'containerDirective') {
      if (n.name === 'step') {
        ctx.errors.push(`${ctx.file}: nested :::step is not allowed`);
        return;
      }
      if (!KNOWN_CONTAINER.has(n.name!)) {
        ctx.errors.push(`${ctx.file}: unknown directive :::${n.name}`);
        return;
      }
      if ((HELP_TIERS as readonly string[]).includes(n.name!)) {
        // <div class="help-tier"><button>Show threats</button><div class="help-body"><p class="help-label">Threats</p>…</div></div>
        const tier = n.name!;
        if (!ctx.inStep) ctx.errors.push(`${ctx.file}: :::${tier} is only allowed inside a step`);
        if (parent?.type !== 'root') ctx.errors.push(`${ctx.file}: :::${tier} must sit directly in the step body, not nested`);
        ctx.tiers.push(tier);
        const label = TIER_LABEL[tier];
        n.data = { hName: 'div', hProperties: { className: ['help-tier'], 'data-tier': tier, 'data-key': `${ctx.spoilerPrefix}#${tier}` } };
        n.children = [
          { type: 'paragraph', children: [{ type: 'text', value: `Show ${label.toLowerCase()}` }], data: { hName: 'button', hProperties: { type: 'button', className: ['help-reveal'] } } },
          {
            type: 'blockquote', // any block container works; hName turns it into a div
            children: [{ type: 'paragraph', children: [{ type: 'text', value: label }], data: { hProperties: { className: ['help-label'] } } }, ...(n.children ?? [])],
            data: { hName: 'div', hProperties: { className: ['help-body'] } },
          },
        ] as never;
        return;
      }
      if (!attrs.when) ctx.errors.push(`${ctx.file}: :::variant missing when=`);
      // A variant that only depends on the pass is plain text in the copies it applies to, and gone from the rest.
      const when = attrs.when && ctx.resolveWhen ? ctx.resolveWhen(attrs.when) : attrs.when;
      if (typeof when === 'boolean') {
        (parent as Parent).children.splice(index!, 1, ...(when ? (n.children ?? []) : []) as never[]);
        return index;
      }
      if (when) ctx.whens.push(when);
      n.data = { hName: 'div', hProperties: { className: ['variant'], 'data-when': when ?? '' } };
      return;
    }

    if (n.type === 'link') {
      const link = n as unknown as Link;
      const m = /^(db|step|hb):(.+)$/.exec(link.url);
      if (m) {
        const kind = m[1] as LinkRef['kind'];
        const target = kind === 'step' && ctx.resolveStep ? ctx.resolveStep(m[2]) : m[2];
        ctx.links.push({ kind, target });
        const route =
          kind === 'db' ? `#/g/${ctx.gameId}/db/${target}` :
          kind === 'step' ? `#/g/${ctx.gameId}/s/${target}` :
          `#/g/${ctx.gameId}/hb/${target.replace('#', '/')}`;
        link.url = route;
        link.data = { hProperties: { 'data-ref': kind, 'data-target': target, className: [`ref-${kind}`] } };
      } else if (/^https?:/.test(link.url)) {
        link.data = { hProperties: { target: '_blank', rel: ['noopener', 'noreferrer'], className: ['ext'] } };
      }
      return;
    }

    if (n.type === 'image') {
      const img = n as unknown as Image;
      if (!img.url.startsWith('media/')) {
        ctx.errors.push(`${ctx.file}: images must live in the pack's media/ folder (${img.url})`);
      } else {
        ctx.images.push(img.url.slice('media/'.length));
        img.url = `content/${ctx.gameId}/${img.url}`;
      }
      if (!img.alt) ctx.errors.push(`${ctx.file}: image ${img.url} needs alt text`);
      img.data = { hProperties: { loading: 'lazy', decoding: 'async', className: ['zoomable'] } };
      return;
    }

    if (n.type === 'paragraph' && /^Done when:/.test(toString(n as never))) {
      n.data = { hProperties: { className: ['done-when'] } };
      return;
    }

    if (n.type === 'paragraph' && /^:{2,}[a-z]/.test(toString(n as never))) {
      ctx.errors.push(`${ctx.file}: malformed directive "${toString(n as never).slice(0, 40)}…" (syntax is ::name[label]{attrs})`);
      return;
    }

    if (n.type === 'heading') {
      const h = n as unknown as Heading;
      h.data = { hProperties: { id: slugify(toString(h)) } };
    }
  });
}

const mdToHast = unified().use(remarkRehype);
const hastToHtml = unified().use(rehypeStringify);

export function renderNodes(nodes: RootContent[], ctx: RenderContext): string {
  const root: Root = { type: 'root', children: structuredClone(nodes) };
  transform(root, ctx);
  const hast = mdToHast.runSync(root);
  return hastToHtml.stringify(hast as never);
}

export function renderInline(src: string, ctx: RenderContext): string {
  const tree = parseMarkdown(src);
  // Unwrap a single paragraph for inline-ish fields.
  const html = renderNodes(tree.children, ctx);
  return html.replace(/^<p>([\s\S]*)<\/p>$/, '$1');
}

export { esc, toString };
