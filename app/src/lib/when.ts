// Tiny parser/evaluator for `when` expressions (see docs/agents/content-schema.md).
// Grammar:  expr := and ('|' and)* ;  and := term ('&' term)* ;  term := '!'? ('vanilla' | 'mod:' id) | '(' expr ')'

export type WhenAst =
  | { t: 'vanilla' }
  | { t: 'mod'; id: string }
  | { t: 'not'; e: WhenAst }
  | { t: 'and'; a: WhenAst; b: WhenAst }
  | { t: 'or'; a: WhenAst; b: WhenAst };

export function parseWhen(src: string): WhenAst {
  const tokens = src.match(/\(|\)|\||&|!|vanilla|mod:[a-z0-9-]+|\S+/g) ?? [];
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
    throw new Error(`Unexpected token "${tok ?? 'end'}" in when="${src}"`);
  }

  const ast = expr();
  if (i < tokens.length) throw new Error(`Unexpected token "${tokens[i]}" in when="${src}"`);
  return ast;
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
