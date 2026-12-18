// Tiny parser/evaluator for `when` expressions (see docs/agents/content-schema.md).
// Grammar:  expr := and ('|' and)* ;  and := term ('&' term)* ;  term := '!'? ('vanilla' | 'mod:' id | 'pass:' id) | '(' expr ')'
// pass: terms are resolved at build time for each copy of a repeated phase (specializePass), so the app never sees them.

export type WhenAst =
  | { t: 'vanilla' }
  | { t: 'mod'; id: string }
  | { t: 'pass'; id: string }
  | { t: 'not'; e: WhenAst }
  | { t: 'and'; a: WhenAst; b: WhenAst }
  | { t: 'or'; a: WhenAst; b: WhenAst };

export function parseWhen(src: string): WhenAst {
  const tokens = src.match(/\(|\)|\||&|!|vanilla|(?:mod|pass):[a-z0-9-]+|\S+/g) ?? [];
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
    if (tok?.startsWith('mod:')) return { t: 'mod', id: tok.slice(4) };
    if (tok?.startsWith('pass:')) return { t: 'pass', id: tok.slice(5) };
    throw new Error(`Unexpected token "${tok ?? 'end'}" in when="${src}"`);
  }

  const ast = expr();
  if (i < tokens.length) throw new Error(`Unexpected token "${tokens[i]}" in when="${src}"`);
  return ast;
}

/** Pass ids named in an expression. */
export function passesInWhen(ast: WhenAst, out: string[] = []): string[] {
  switch (ast.t) {
    case 'pass': out.push(ast.id); break;
    case 'not': passesInWhen(ast.e, out); break;
    case 'and': case 'or': passesInWhen(ast.a, out); passesInWhen(ast.b, out); break;
  }
  return out;
}

/** Resolves pass: terms for one pass. true/false when the result no longer depends on mods. */
export function specializePass(ast: WhenAst, pass: string): WhenAst | boolean {
  switch (ast.t) {
    case 'pass': return ast.id === pass;
    case 'vanilla': case 'mod': return ast;
    case 'not': {
      const e = specializePass(ast.e, pass);
      return typeof e === 'boolean' ? !e : { t: 'not', e };
    }
    case 'and': case 'or': {
      const a = specializePass(ast.a, pass), b = specializePass(ast.b, pass);
      const absorbing = ast.t === 'or';
      if (a === absorbing || b === absorbing) return absorbing;
      if (typeof a === 'boolean') return b;
      if (typeof b === 'boolean') return a;
      return { t: ast.t, a, b };
    }
  }
}

export function whenToString(ast: WhenAst): string {
  switch (ast.t) {
    case 'vanilla': return 'vanilla';
    case 'mod': return `mod:${ast.id}`;
    case 'pass': return `pass:${ast.id}`;
    case 'not': return `!${ast.e.t === 'and' || ast.e.t === 'or' ? `(${whenToString(ast.e)})` : whenToString(ast.e)}`;
    case 'and': return `(${whenToString(ast.a)} & ${whenToString(ast.b)})`;
    case 'or': return `(${whenToString(ast.a)} | ${whenToString(ast.b)})`;
  }
}

export function modsInWhen(ast: WhenAst, out: string[] = []): string[] {
  switch (ast.t) {
    case 'mod': out.push(ast.id); break;
    case 'not': modsInWhen(ast.e, out); break;
    case 'and': case 'or': modsInWhen(ast.a, out); modsInWhen(ast.b, out); break;
  }
  return out;
}

export function evalWhenAst(ast: WhenAst, active: readonly string[]): boolean {
  switch (ast.t) {
    case 'vanilla': return active.length === 0;
    case 'mod': return active.includes(ast.id);
    case 'pass': return true; // resolved at build time; never shipped
    case 'not': return !evalWhenAst(ast.e, active);
    case 'and': return evalWhenAst(ast.a, active) && evalWhenAst(ast.b, active);
    case 'or': return evalWhenAst(ast.a, active) || evalWhenAst(ast.b, active);
  }
}

const cache = new Map<string, WhenAst | null>();

/** Evaluate a when-string against active mods. Missing/empty = always true. Invalid = true (validator catches it). */
export function evalWhen(src: string | undefined, active: readonly string[]): boolean {
  if (!src) return true;
  let ast = cache.get(src);
  if (ast === undefined) {
    try { ast = parseWhen(src); } catch { ast = null; }
    cache.set(src, ast);
  }
  return ast ? evalWhenAst(ast, active) : true;
}
