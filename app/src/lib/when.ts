// Tiny parser/evaluator for `when` expressions (see docs/agents/content-schema.md).
// Grammar:  expr := and ('|' and)* ;  and := term ('&' term)* ;
//           term := '!'? ('vanilla' | 'mod:' id | 'pass:' id | 'build:' id | 'opt:' id | 'pick:' id ('@' pass)?) | '(' expr ')'
// pass: terms are resolved at build time for each copy of a repeated phase (specializePass), so the app never sees them.
// The app evaluates against a list of active terms: mod ids as they are, and "build:x", "opt:x", "pick:x[@pass]"
// for the active character (route.ts → whenTerms).

/** Terms that describe the active character. */
export type CharTerm = 'build' | 'opt' | 'pick';

export type WhenAst =
  | { t: 'vanilla' }
  | { t: 'mod'; id: string }
  | { t: 'pass'; id: string }
  | { t: CharTerm; id: string }
  | { t: 'not'; e: WhenAst }
  | { t: 'and'; a: WhenAst; b: WhenAst }
  | { t: 'or'; a: WhenAst; b: WhenAst };

const PREFIXED = /^(mod|pass|build|opt|pick):([a-z0-9-]+(?:@[a-z0-9-]+)?)$/;

export function parseWhen(src: string): WhenAst {
  const tokens = src.match(/\(|\)|\||&|!|vanilla|[a-z]+:[a-z0-9@-]+|\S+/g) ?? [];
  let i = 0;
  const peek = () => tokens[i];
  const next = () => tokens[i++];

  function expr(): WhenAst {
    let a = and();
    while (peek() === '|') {
      next();
      a = { t: 'or', a, b: and() };
    }
    return a;
  }
  function and(): WhenAst {
    let a = term();
    while (peek() === '&') {
      next();
      a = { t: 'and', a, b: term() };
    }
    return a;
  }
  function term(): WhenAst {
    const tok = next();
    if (tok === '!') return { t: 'not', e: term() };
    if (tok === '(') {
      const e = expr();
      if (next() !== ')') throw new Error(`Missing ')' in when="${src}"`);
      return e;
    }
    if (tok === 'vanilla') return { t: 'vanilla' };
    const m = tok ? PREFIXED.exec(tok) : null;
    if (m && (m[1] === 'pick' || !m[2].includes('@'))) return { t: m[1] as 'mod', id: m[2] };
    throw new Error(`Unexpected token "${tok ?? 'end'}" in when="${src}"`);
  }

  const ast = expr();
  if (i < tokens.length) throw new Error(`Unexpected token "${tokens[i]}" in when="${src}"`);
  return ast;
}

/** Every term of one kind named in an expression, e.g. termsInWhen(ast, 'mod'). */
export function termsInWhen(ast: WhenAst, kind: 'mod' | 'pass' | CharTerm, out: string[] = []): string[] {
  switch (ast.t) {
    case 'not': termsInWhen(ast.e, kind, out); break;
    case 'and': case 'or': termsInWhen(ast.a, kind, out); termsInWhen(ast.b, kind, out); break;
    case 'vanilla': break;
    default: if (ast.t === kind) out.push(ast.id);
  }
  return out;
}

export const modsInWhen = (ast: WhenAst) => termsInWhen(ast, 'mod');
export const passesInWhen = (ast: WhenAst) => termsInWhen(ast, 'pass');

/** Resolves pass: terms for one pass, and gives bare pick: terms of per-pass choices this pass ("pick:x@pass").
 *  true/false when the result no longer depends on anything else. */
export function specializePass(ast: WhenAst, pass: string, perPassPicks?: ReadonlySet<string>): WhenAst | boolean {
  switch (ast.t) {
    case 'pass': return ast.id === pass;
    case 'pick': return perPassPicks?.has(ast.id) ? { t: 'pick', id: `${ast.id}@${pass}` } : ast;
    case 'not': {
      const e = specializePass(ast.e, pass, perPassPicks);
      return typeof e === 'boolean' ? !e : { t: 'not', e };
    }
    case 'and': case 'or': {
      const a = specializePass(ast.a, pass, perPassPicks), b = specializePass(ast.b, pass, perPassPicks);
      const absorbing = ast.t === 'or';
      if (a === absorbing || b === absorbing) return absorbing;
      if (typeof a === 'boolean') return b;
      if (typeof b === 'boolean') return a;
      return { t: ast.t, a, b };
    }
    default: return ast;
  }
}

export function whenToString(ast: WhenAst): string {
  switch (ast.t) {
    case 'vanilla': return 'vanilla';
    case 'not': return `!${ast.e.t === 'and' || ast.e.t === 'or' ? `(${whenToString(ast.e)})` : whenToString(ast.e)}`;
    case 'and': return `(${whenToString(ast.a)} & ${whenToString(ast.b)})`;
    case 'or': return `(${whenToString(ast.a)} | ${whenToString(ast.b)})`;
    default: return `${ast.t}:${ast.id}`;
  }
}

export function evalWhenAst(ast: WhenAst, active: readonly string[]): boolean {
  switch (ast.t) {
    case 'vanilla': return !active.some((t) => !t.includes(':')); // no mod active
    case 'mod': return active.includes(ast.id);
    case 'pass': return true; // resolved at build time; never shipped
    case 'not': return !evalWhenAst(ast.e, active);
    case 'and': return evalWhenAst(ast.a, active) && evalWhenAst(ast.b, active);
    case 'or': return evalWhenAst(ast.a, active) || evalWhenAst(ast.b, active);
    default: return active.includes(`${ast.t}:${ast.id}`);
  }
}

const cache = new Map<string, WhenAst | null>();

/** Evaluate a when-string against active terms (mods, plus the character's). Missing/empty = always true. Invalid = true (validator catches it). */
export function evalWhen(src: string | undefined, active: readonly string[]): boolean {
  if (!src) return true;
  let ast = cache.get(src);
  if (ast === undefined) {
    try { ast = parseWhen(src); } catch { ast = null; }
    cache.set(src, ast);
  }
  return ast ? evalWhenAst(ast, active) : true;
}
