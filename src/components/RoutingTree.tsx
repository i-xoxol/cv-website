/**
 * Radial drawing of a G.H.O.S.T. decoy routing tree: branching 3, depth 4,
 * so 81 deliveries leave the sender and exactly one of them is the real
 * recipient. The geometry is computed once at build time; no client code.
 */
const BRANCHING = 3;
const DEPTH = 4;
const LEAVES = BRANCHING ** DEPTH;
/** Index of the real recipient among the 81 deliveries (drawn upper left). */
const REAL_LEAF = 49;
const RADIUS = 250;

const radiusOf = (level: number) => (level / DEPTH) * RADIUS;

function angleOf(level: number, index: number) {
  const span = BRANCHING ** (DEPTH - level);
  return (((index * span + span / 2) / LEAVES) * Math.PI * 2);
}

function point(level: number, index: number) {
  const r = radiusOf(level);
  const a = angleOf(level, index);
  return { x: r * Math.cos(a), y: r * Math.sin(a), r, a };
}

const f = (n: number) => n.toFixed(2);

/** Elbow edge: follow the parent's ring to the child's angle, then go outward. */
function edge(level: number, index: number) {
  const child = point(level + 1, index);
  if (level === 0) return `M0 0L${f(child.x)} ${f(child.y)}`;
  const parent = point(level, Math.floor(index / BRANCHING));
  const ax = parent.r * Math.cos(child.a);
  const ay = parent.r * Math.sin(child.a);
  const sweep = child.a > parent.a ? 1 : 0;
  return `M${f(parent.x)} ${f(parent.y)}A${f(parent.r)} ${f(parent.r)} 0 0 ${sweep} ${f(ax)} ${f(ay)}L${f(child.x)} ${f(child.y)}`;
}

const realIndexAt = (level: number) => Math.floor(REAL_LEAF / BRANCHING ** (DEPTH - level));

const decoyEdges: string[] = [];
const routeEdges: string[] = [];
const nodes: { x: number; y: number; level: number }[] = [];
for (let level = 0; level < DEPTH; level++) {
  const count = BRANCHING ** (level + 1);
  for (let index = 0; index < count; index++) {
    const onRoute = realIndexAt(level + 1) === index;
    (onRoute ? routeEdges : decoyEdges).push(edge(level, index));
    const p = point(level + 1, index);
    nodes.push({ x: p.x, y: p.y, level: level + 1 });
  }
}
const real = point(DEPTH, REAL_LEAF);

export default function RoutingTree({ title, description, className }: { title: string; description: string; className?: string }) {
  return (
    <svg
      className={className ? `tree ${className}` : "tree"}
      viewBox="-270 -270 540 540"
      role="img"
      aria-labelledby="tree-title tree-desc"
    >
      <title id="tree-title">{title}</title>
      <desc id="tree-desc">{description}</desc>
      <g className="tree__rings">
        {[1, 2, 3, 4].map((level) => (
          <circle key={level} r={radiusOf(level)} />
        ))}
      </g>
      <path className="tree__decoys" d={decoyEdges.join("")} />
      <g className="tree__nodes">
        {nodes.map((n, i) => (
          <circle key={i} cx={f(n.x)} cy={f(n.y)} r={n.level === DEPTH ? 2.2 : 2.8} />
        ))}
      </g>
      {routeEdges.map((d, i) => (
        <path key={d} className="tree__route" d={d} pathLength={1} style={{ animationDelay: `${600 + i * 380}ms` }} />
      ))}
      <circle className="tree__sender" r={6} />
      <circle className="tree__target-ring" cx={f(real.x)} cy={f(real.y)} r={11} />
      <circle className="tree__target" cx={f(real.x)} cy={f(real.y)} r={4.5} />
    </svg>
  );
}
