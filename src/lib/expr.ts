/**
 * Turn an expression string from a theorem file ("1/x", "sin(1/x)", "x**2")
 * into a JS function. Everything on `Math` (sin, cos, exp, PI, abs, floor…)
 * is in scope, so authors never need to write `Math.`.
 *
 * The strings come only from our own content files, never from users.
 */
export type RealFn = (x: number) => number;

const MATH_NAMES = Object.getOwnPropertyNames(Math);
const cache = new Map<string, RealFn>();

export function compile(expr: string): RealFn {
  const hit = cache.get(expr);
  if (hit) return hit;
  let fn: RealFn;
  try {
    // eslint-disable-next-line no-new-func
    const raw = new Function('x', `const {${MATH_NAMES.join(',')}} = Math; return (${expr});`) as RealFn;
    fn = (x) => {
      const y = Number(raw(x));
      return Number.isFinite(y) ? y : NaN;
    };
  } catch (err) {
    console.error(`Could not parse expression "${expr}":`, err);
    fn = () => NaN;
  }
  cache.set(expr, fn);
  return fn;
}
