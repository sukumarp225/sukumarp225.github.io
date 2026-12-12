import type { ReactNode } from 'react';
import type { VisualKind } from '../content';

/*
 * Art-directed vector scenes, one per project. They are compositions — not
 * screenshots — so they carry no data: bar heights, skeleton lines and node
 * positions are illustrative, and labels name only verified facts.
 * Rendered as SVG so they stay sharp at every size and cost almost nothing.
 */

type SceneProps = { uid: string };

const W = 800;
const H = 640;

function Frame({
  uid,
  children,
  label,
}: SceneProps & { children: ReactNode; label: string }) {
  return (
    // A labelled inline SVG is the right element here; <img> can't host the composition.
    <svg
      className="pv-svg"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="img"
      aria-label={label}
    >
      <defs>
        <filter id={`sh-${uid}`} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow
            dx="0"
            dy="18"
            stdDeviation="22"
            floodColor="#0b0b0b"
            floodOpacity="0.10"
          />
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="2"
            floodColor="#0b0b0b"
            floodOpacity="0.06"
          />
        </filter>
        <radialGradient id={`glow-${uid}`} cx="70%" cy="20%" r="80%">
          <stop offset="0" stopColor="var(--pv-glow)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--pv-glow)" stopOpacity="0" />
        </radialGradient>
        <pattern
          id={`dots-${uid}`}
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.5" cy="1.5" r="1.2" className="s-dot" />
        </pattern>
      </defs>
      <rect width={W} height={H} className="s-bg" />
      <rect width={W} height={H} fill={`url(#dots-${uid})`} opacity="0.5" />
      <rect width={W} height={H} fill={`url(#glow-${uid})`} />
      {children}
    </svg>
  );
}

const Card = ({
  uid,
  x,
  y,
  w,
  h,
  r = 20,
  cls = 's-card',
}: {
  uid: string;
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  cls?: string;
}) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={r}
    className={cls}
    filter={`url(#sh-${uid})`}
  />
);
const Skel = ({
  x,
  y,
  w,
  h = 8,
  cls = 's-skel',
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  cls?: string;
}) => <rect x={x} y={y} width={w} height={h} rx={h / 2} className={cls} />;
const Label = ({
  x,
  y,
  children,
  cls = 's-label',
  anchor,
}: {
  x: number;
  y: number;
  children: ReactNode;
  cls?: string;
  anchor?: 'middle' | 'end';
}) => (
  <text x={x} y={y} className={cls} textAnchor={anchor}>
    {children}
  </text>
);
const Chrome = ({ x, y }: { x: number; y: number }) => (
  <g className="s-chrome">
    <circle cx={x} cy={y} r="4.5" />
    <circle cx={x + 15} cy={y} r="4.5" />
    <circle cx={x + 30} cy={y} r="4.5" />
  </g>
);

// ─── Shared report chrome ────────────────────────────────────────────────────
function ReportHeader({
  title,
  tag,
  tagKind,
}: {
  title: string;
  tag: string;
  tagKind: 'ok' | 'warn';
}) {
  return (
    <>
      <Chrome x={72} y={76} />
      <Label x={124} y={81} cls="s-label">
        {title}
      </Label>
      <rect
        x={612}
        y={63}
        width={124}
        height={26}
        rx={13}
        className={tagKind === 'ok' ? 's-ok-bg' : 's-warn-bg'}
      />
      {tagKind === 'ok' && <circle cx={630} cy={76} r={4} className="s-ok" />}
      <Label
        x={tagKind === 'ok' ? 642 : 674}
        y={81}
        cls={tagKind === 'ok' ? 's-ok-text' : 's-warn-text s-tag-text'}
        anchor={tagKind === 'ok' ? undefined : 'middle'}
      >
        {tag}
      </Label>
    </>
  );
}

function Kpi({
  x,
  y = 112,
  w = 162,
  label,
  value,
  sub,
  accent,
  check,
}: {
  x: number;
  y?: number;
  w?: number;
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
  check?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={92}
        rx={14}
        className={accent ? 's-accent-soft' : 's-tint'}
      />
      <Label x={x + 14} y={y + 24} cls="s-micro">
        {label}
      </Label>
      <Label
        x={x + 14}
        y={y + 56}
        cls={accent ? 's-kpi s-kpi-accent' : 's-kpi'}
      >
        {value}
      </Label>
      <Label x={x + 14} y={y + 78} cls="s-tiny">
        {sub}
      </Label>
      {check && (
        <g transform={`translate(${x + w - 26} ${y + 66})`}>
          <circle cx={6} cy={6} r={7} className="s-ok-bg" />
          <path d="M3 6.2l2 2 4-4.6" className="s-check-ok" />
        </g>
      )}
    </g>
  );
}

// ─── LLM agents — workflow canvas + approval queue (SAMPLE) ──────────────────
function Agents({ uid }: SceneProps) {
  const nodes = [
    { x: 84, y: 150, w: 120, t: 'WhatsApp', s: 'trigger' },
    { x: 84, y: 214, w: 120, t: 'Email', s: 'trigger' },
    { x: 244, y: 176, w: 132, t: 'AI Agent', s: 'LangChain', accent: true },
    { x: 414, y: 176, w: 158, t: 'Human approval', s: 'gate', gate: true },
    { x: 598, y: 176, w: 124, t: 'Send reply', s: 'channel' },
  ];
  const tools = [
    { x: 206, t: 'LLM' },
    { x: 282, t: 'PGVector' },
    { x: 358, t: 'Memory' },
  ];
  return (
    <Frame
      uid={uid}
      label="Sample-data illustration: an n8n workflow where an AI agent drafts replies with retrieval and memory, and a human approves before sending"
    >
      <Card uid={uid} x={40} y={40} w={720} h={560} r={24} />
      <ReportHeader
        title="n8n · Support agent workflow"
        tag="Sample data"
        tagKind="warn"
      />
      {/* Canvas */}
      <rect
        x={64}
        y={112}
        width={672}
        height={232}
        rx={14}
        className="s-canvas"
      />
      <rect
        x={64}
        y={112}
        width={672}
        height={232}
        rx={14}
        fill={`url(#dots-${uid})`}
        opacity={0.9}
      />
      {/* edges */}
      <path
        d="M204 170 C 226 170, 226 198, 244 198"
        className="s-edge s-flow"
      />
      <path
        d="M204 234 C 226 234, 226 208, 244 208"
        className="s-edge s-flow"
      />
      <path d="M376 202 H 414" className="s-edge s-flow" />
      <path d="M572 202 H 598" className="s-edge s-flow s-flow-slow" />
      {tools.map((t) => (
        <path
          key={t.t}
          d={`M310 228 C 310 248, ${t.x + 34} 252, ${t.x + 34} 270`}
          className="s-edge-sub"
        />
      ))}
      {nodes.map((n) => (
        <g key={n.t}>
          <rect
            x={n.x}
            y={n.y}
            width={n.w}
            height={52}
            rx={12}
            className={
              n.accent ? 's-node-accent' : n.gate ? 's-node-gate' : 's-node-box'
            }
          />
          <rect
            x={n.x + 10}
            y={n.y + 12}
            width={28}
            height={28}
            rx={8}
            className={n.accent ? 's-node-ico-accent' : 's-node-ico'}
          />
          <Label
            x={n.x + 46}
            y={n.y + 24}
            cls={n.accent ? 's-row s-on-ink' : 's-row'}
          >
            {n.t}
          </Label>
          <Label
            x={n.x + 46}
            y={n.y + 40}
            cls={n.accent ? 's-tiny s-on-ink-mute' : 's-tiny'}
          >
            {n.s}
          </Label>
        </g>
      ))}
      <circle cx={562} cy={184} r={4} className="s-warn-dot s-live" />
      {tools.map((t) => (
        <g key={t.t}>
          <rect
            x={t.x}
            y={270}
            width={68}
            height={30}
            rx={15}
            className="s-pill"
          />
          <Label x={t.x + 34} y={290} cls="s-tiny s-strong" anchor="middle">
            {t.t}
          </Label>
        </g>
      ))}
      <Label x={80} y={330} cls="s-feed-text s-dark-text">
        Executions today · all replies gated
      </Label>

      {/* Approval queue */}
      <Label x={64} y={378} cls="s-micro">
        APPROVAL QUEUE
      </Label>
      <rect
        x={64}
        y={390}
        width={672}
        height={190}
        rx={14}
        className="s-tint"
      />
      <circle cx={92} cy={420} r={12} className="s-avatar" />
      <Label x={112} y={416} cls="s-row">
        Customer · WhatsApp
      </Label>
      <Label x={112} y={432} cls="s-tiny">
        “Hi, has my order been dispatched yet?”
      </Label>
      <rect
        x={112}
        y={450}
        width={420}
        height={70}
        rx={12}
        className="s-draft"
      />
      <Label x={126} y={472} cls="s-micro s-accent-text">
        AGENT DRAFT · 3 SOURCES · MEMORY
      </Label>
      <Label x={126} y={494} cls="s-tiny s-strong">
        Yes — it left our warehouse this morning. You’ll get
      </Label>
      <Label x={126} y={510} cls="s-tiny s-strong">
        a tracking link on WhatsApp shortly.
      </Label>
      <rect
        x={560}
        y={450}
        width={152}
        height={32}
        rx={16}
        className="s-accent"
      />
      <Label x={636} y={471} cls="s-btn" anchor="middle">
        Approve & send
      </Label>
      <rect
        x={560}
        y={490}
        width={72}
        height={30}
        rx={15}
        className="s-ghost"
      />
      <Label x={596} y={510} cls="s-tiny s-strong" anchor="middle">
        Edit
      </Label>
      <rect
        x={640}
        y={490}
        width={72}
        height={30}
        rx={15}
        className="s-ghost"
      />
      <Label x={676} y={510} cls="s-tiny s-strong" anchor="middle">
        Reject
      </Label>
      <Label x={112} y={556} cls="s-tiny">
        Nothing reaches a customer without a human sign-off.
      </Label>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={690 + i * 10}
          cy={552}
          r={3}
          className="s-typing-dot s-typing"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </Frame>
  );
}

// ─── ZeroHuman — clinical insight engine (SAMPLE) ────────────────────────────
function ZeroHuman({ uid }: SceneProps) {
  const docs = [
    { t: 'Discharge summary.pdf', s: 'Indexed', p: 1 },
    { t: 'Lab report — CBC.pdf', s: 'Indexed', p: 1 },
    { t: 'Radiology note.txt', s: 'Indexing', p: 0.62 },
    { t: 'Claims export.csv', s: 'Queued', p: 0.12 },
  ];
  return (
    <Frame
      uid={uid}
      label="Sample-data illustration: ZeroHuman ingests medical records and answers a question with cited insights"
    >
      <Card uid={uid} x={40} y={40} w={720} h={560} r={24} />
      <ReportHeader
        title="ZeroHuman · Insight engine"
        tag="Sample data"
        tagKind="warn"
      />

      {/* Sources */}
      <Label x={64} y={128} cls="s-micro">
        SOURCES · RAG INDEX
      </Label>
      {docs.map((d, i) => {
        const y = 142 + i * 62;
        return (
          <g key={d.t}>
            <rect
              x={64}
              y={y}
              width={260}
              height={52}
              rx={12}
              className="s-tint"
            />
            <rect
              x={76}
              y={y + 12}
              width={22}
              height={28}
              rx={4}
              className="s-doc"
            />
            <path
              d={`M${84} ${y + 22}h8M${84} ${y + 28}h8M${84} ${y + 34}h5`}
              className="s-doc-lines"
            />
            <Label x={110} y={y + 24} cls="s-row">
              {d.t}
            </Label>
            <rect
              x={110}
              y={y + 34}
              width={136}
              height={4}
              rx={2}
              className="s-track"
            />
            <rect
              x={110}
              y={y + 34}
              width={136 * d.p}
              height={4}
              rx={2}
              className={
                d.p === 1 ? 's-fill-ok s-fill' : 's-fill-accent s-fill'
              }
              style={{ animationDelay: `${i * 0.25}s` }}
            />
            <Label
              x={312}
              y={y + 39}
              cls={d.p === 1 ? 's-tiny s-ok-strong' : 's-tiny'}
              anchor="end"
            >
              {d.s}
            </Label>
          </g>
        );
      })}

      {/* Question + answer */}
      <rect
        x={344}
        y={112}
        width={392}
        height={44}
        rx={22}
        className="s-query"
      />
      <circle cx={368} cy={134} r={8} className="s-accent" />
      <Label x={386} y={139} cls="s-tiny s-strong">
        Which patients need follow-up after abnormal labs?
      </Label>
      <rect
        x={344}
        y={170}
        width={392}
        height={226}
        rx={14}
        className="s-ink-card"
      />
      <Label x={364} y={196} cls="s-micro s-on-ink-mute">
        INSIGHT · GROUNDED IN 3 SOURCES
      </Label>
      <Label x={364} y={232} cls="s-kpi s-on-ink">
        3 patients flagged
      </Label>
      <Label x={364} y={256} cls="s-tiny s-on-ink-mute">
        Abnormal results with no follow-up visit recorded.
      </Label>
      {['Lab p.2', 'Discharge', 'Radiology'].map((c, i) => (
        <g key={c}>
          <rect
            x={364 + i * 104}
            y={274}
            width={96}
            height={24}
            rx={12}
            className="s-cite"
          />
          <Label x={376 + i * 104} y={290} cls="s-tiny s-on-ink">
            [{i + 1}] {c}
          </Label>
        </g>
      ))}
      <path
        d="M364 372 C 400 360, 430 340, 470 348 S 540 312, 580 320 S 650 300, 716 306"
        pathLength={1}
        className="s-spark s-draw"
      />
      <Label x={364} y={330} cls="s-micro s-on-ink-mute">
        ROI TRACKER
      </Label>

      {/* Bottom: insight feed */}
      <rect
        x={64}
        y={410}
        width={672}
        height={166}
        rx={14}
        className="s-tint"
      />
      <Label x={80} y={434} cls="s-micro">
        RECENT INSIGHTS
      </Label>
      {[
        {
          t: 'Follow-up gaps after abnormal results',
          s: 'Clinical quality',
          tag: 'High',
        },
        {
          t: 'Duplicate diagnostic orders this month',
          s: 'Cost',
          tag: 'Review',
        },
        { t: 'Readmission risk cohort refreshed', s: 'Operations', tag: 'New' },
      ].map((r, i) => {
        const y = 466 + i * 36;
        return (
          <g key={r.t}>
            <line x1={80} y1={y - 18} x2={720} y2={y - 18} className="s-axis" />
            <Label x={80} y={y} cls="s-row">
              {r.t}
            </Label>
            <Label x={470} y={y} cls="s-tiny">
              {r.s}
            </Label>
            <rect
              x={640}
              y={y - 14}
              width={64}
              height={20}
              rx={10}
              className={i === 0 ? 's-warn-bg' : 's-accent-soft'}
            />
            <Label
              x={672}
              y={y}
              cls={
                i === 0
                  ? 's-warn-text s-pill-text'
                  : 's-pill-text s-accent-text'
              }
              anchor="middle"
            >
              {r.tag}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

// ─── Hospital procurement — executive BI (VERIFIED figures) ──────────────────
function Procurement({ uid }: SceneProps) {
  const bars = [0.72, 0.94, 0.58, 0.82, 0.46, 0.66];
  const personas = ['Clinical', 'Procurement', 'Finance', '', '', ''];
  return (
    <Frame
      uid={uid}
      label="Executive BI for a multi-unit hospital network: ₹243 Cr revenue, 18,504 SKUs, 6 units, a 36-question discovery framework across 6 stakeholder personas"
    >
      <Card uid={uid} x={40} y={40} w={720} h={560} r={24} />
      <ReportHeader
        title="Hospital network · Executive BI"
        tag="Verified"
        tagKind="ok"
      />
      <Kpi x={64} label="REVENUE" value="₹243 Cr" sub="network-wide" />
      <Kpi x={234} label="SKUs" value="18,504" sub="procurement catalogue" />
      <Kpi x={404} label="HOSPITAL UNITS" value="6" sub="analysed as one" />
      <Kpi
        x={574}
        label="DISCOVERY"
        value="36 Qs"
        sub="across 6 personas"
        accent
      />

      {/* Spend by unit */}
      <rect
        x={64}
        y={220}
        width={420}
        height={210}
        rx={14}
        className="s-tint"
      />
      <Label x={80} y={244} cls="s-micro">
        PROCUREMENT BY UNIT
      </Label>
      <Label x={468} y={244} cls="s-tiny" anchor="end">
        relative · illustrative
      </Label>
      <line x1={92} y1={398} x2={460} y2={398} className="s-axis-strong" />
      {bars.map((b, i) => (
        <g key={i}>
          <rect
            x={104 + i * 60}
            y={398 - b * 130}
            width={34}
            height={b * 130}
            rx={6}
            className={i === 1 ? 's-accent s-grow' : 's-bar-ink s-grow'}
            style={{ animationDelay: `${i * 0.08}s` }}
          />
          <Label x={121 + i * 60} y={418} cls="s-tick" anchor="middle">
            U{i + 1}
          </Label>
        </g>
      ))}

      {/* Opportunities */}
      <rect
        x={500}
        y={220}
        width={236}
        height={210}
        rx={14}
        className="s-ink-card"
      />
      <Label x={516} y={244} cls="s-micro s-on-ink-mute">
        OPPORTUNITIES SURFACED
      </Label>
      {['Vendor rationalisation', 'Consolidation', 'SCM operations view'].map(
        (o, i) => (
          <g key={o}>
            <line
              x1={516}
              y1={274 + i * 48}
              x2={720}
              y2={274 + i * 48}
              className="s-rule-dark"
            />
            <circle cx={524} cy={298 + i * 48} r={4} className="s-ok" />
            <Label x={538} y={303 + i * 48} cls="s-row s-on-ink">
              {o}
            </Label>
            <path d={`M${706} ${294 + i * 48}l6 4-6 4`} className="s-chevron" />
          </g>
        ),
      )}

      {/* Discovery framework */}
      <rect
        x={64}
        y={446}
        width={672}
        height={130}
        rx={14}
        className="s-tint"
      />
      <Label x={80} y={470} cls="s-micro">
        DISCOVERY FRAMEWORK · 36 QUESTIONS · 6 STAKEHOLDER PERSONAS
      </Label>
      {personas.map((p, i) => (
        <g key={i}>
          <circle
            cx={112 + i * 104}
            cy={516}
            r={20}
            className={i < 3 ? 's-persona' : 's-persona-muted'}
          />
          <circle
            cx={112 + i * 104}
            cy={510}
            r={6}
            className="s-persona-head"
          />
          <path
            d={`M${100 + i * 104} 528a12 9 0 0 1 24 0`}
            className="s-persona-body"
          />
          <Label x={112 + i * 104} y={556} cls="s-tiny" anchor="middle">
            {p || `Persona ${i + 1}`}
          </Label>
        </g>
      ))}
    </Frame>
  );
}

// ─── Tea Board — registers reconciled into the canonical model (VERIFIED) ───
function Compliance({ uid }: SceneProps) {
  const offices = ['Office A', 'Office B', 'Office C'];
  const checks = [
    { t: 'TMCO 2003 → requirements', s: 'Done' },
    { t: '60-parameter canonical model', s: 'Done' },
    { t: 'Acceptance criteria', s: 'Done' },
    { t: 'Phased implementation', s: 'In progress' },
  ];
  return (
    <Frame
      uid={uid}
      label="Tea Board of India, South Zone: 3,333 records from three regional offices reconciled into a 60-parameter canonical model for TMCO 2003 compliance"
    >
      <Card uid={uid} x={40} y={40} w={720} h={560} r={24} />
      <ReportHeader
        title="TMCO 2003 · Compliance data model"
        tag="Verified"
        tagKind="ok"
      />

      {/* Regional registers */}
      <Label x={64} y={128} cls="s-micro">
        REGIONAL REGISTERS · DIVERGENT SCHEMAS
      </Label>
      {offices.map((o, i) => {
        const y = 142 + i * 82;
        return (
          <g key={o}>
            <rect
              x={64}
              y={y}
              width={196}
              height={70}
              rx={12}
              className="s-tint"
            />
            <Label x={78} y={y + 24} cls="s-row">
              {o}
            </Label>
            <Label x={246} y={y + 24} cls="s-tick" anchor="end">
              SCHEMA {String.fromCharCode(65 + i)}
            </Label>
            {[0, 1, 2, 3].map((k) => (
              <rect
                key={k}
                x={78 + k * 42}
                y={y + 38}
                width={[34, 26, 38, 30][(k + i) % 4]}
                height={14}
                rx={4}
                className={k === i ? 's-warn-bg' : 's-chip'}
              />
            ))}
          </g>
        );
      })}
      {/* flows into reconciliation */}
      {[177, 259, 341].map((y, i) => (
        <path
          key={y}
          d={`M260 ${y} C 300 ${y}, 300 259, 330 259`}
          className="s-edge s-flow"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
      <circle cx={344} cy={259} r={16} className="s-ink-fill" />
      <path d="M337 259h14M346 253l5 6-5 6" className="s-arrow-light" />
      <path d="M360 259 H 396" className="s-edge s-flow" />
      <rect
        x={300}
        y={300}
        width={88}
        height={22}
        rx={11}
        className="s-accent-soft"
      />
      <Label x={344} y={315} cls="s-pill-text s-accent-text" anchor="middle">
        3,333 records
      </Label>

      {/* Canonical model — 60 parameters fill in */}
      <rect
        x={396}
        y={142}
        width={340}
        height={234}
        rx={14}
        className="s-ink-card"
      />
      <Label x={414} y={168} cls="s-micro s-on-ink-mute">
        CANONICAL MODEL
      </Label>
      <Label x={414} y={204} cls="s-kpi s-on-ink">
        60 parameters
      </Label>
      {Array.from({ length: 60 }, (_, k) => {
        const c = k % 12;
        const r = Math.floor(k / 12);
        return (
          <rect
            key={k}
            x={414 + c * 25.5}
            y={222 + r * 28}
            width={20}
            height={20}
            rx={5}
            className="s-cell-dark s-cell-on"
            style={{ animationDelay: `${0.4 + k * 0.035}s` }}
          />
        );
      })}

      {/* Delivery checklist */}
      <rect
        x={64}
        y={398}
        width={672}
        height={178}
        rx={14}
        className="s-tint"
      />
      <Label x={80} y={422} cls="s-micro">
        DELIVERY · TEA BOARD OF INDIA, SOUTH ZONE
      </Label>
      {checks.map((c, i) => {
        const y = 456 + i * 30;
        const done = c.s === 'Done';
        return (
          <g key={c.t}>
            <circle
              cx={90}
              cy={y - 5}
              r={8}
              className={done ? 's-node-done' : 's-node-now'}
            />
            {done && (
              <path d={`M86 ${y - 5}l3 3 5-6`} className="s-node-check" />
            )}
            <Label x={110} y={y} cls="s-row">
              {c.t}
            </Label>
            <Label
              x={720}
              y={y}
              cls={done ? 's-tiny s-ok-strong' : 's-tiny'}
              anchor="end"
            >
              {c.s}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

// ─── Tech Mahindra CSAT & RMT leadership view (verified facts + SAMPLE KPIs) ─
function Dashboard({ uid }: SceneProps) {
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const rmt = [
    0.62, 0.7, 0.66, 0.74, 0.78, 0.72, 0.8, 0.84, 0.79, 0.86, 0.88, 0.9,
  ];
  return (
    <Frame
      uid={uid}
      label="Power BI leadership view consolidating four source systems; CSAT and RMT values shown are sample data"
    >
      <Card uid={uid} x={40} y={40} w={720} h={560} r={24} />
      <ReportHeader
        title="CSAT & RMT · Leadership view"
        tag="Sample KPIs"
        tagKind="warn"
      />

      {/* Sources rail */}
      <rect
        x={64}
        y={112}
        width={150}
        height={464}
        rx={14}
        className="s-tint"
      />
      <Label x={80} y={136} cls="s-micro">
        SOURCE SYSTEMS
      </Label>
      {[1, 2, 3, 4].map((n, i) => (
        <g key={n}>
          <rect
            x={80}
            y={152 + i * 54}
            width={118}
            height={40}
            rx={10}
            className="s-pill"
          />
          <circle
            cx={98}
            cy={172 + i * 54}
            r={5}
            className="s-ok s-live"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
          <Label x={112} y={177 + i * 54} cls="s-tiny s-strong">
            Source {n}
          </Label>
        </g>
      ))}
      <path d="M139 372 V 404" className="s-edge s-flow" />
      <rect
        x={80}
        y={404}
        width={118}
        height={40}
        rx={10}
        className="s-ink-fill"
      />
      <Label x={139} y={429} cls="s-btn s-btn-sm" anchor="middle">
        Unified model
      </Label>
      <Label x={80} y={474} cls="s-tiny">
        Auto-refresh replaced
      </Label>
      <Label x={80} y={490} cls="s-tiny">
        the manual cycle.
      </Label>

      {/* KPIs */}
      <Kpi x={230} w={120} label="CSAT" value="4.6" sub="of 5 · sample" />
      <Kpi x={358} w={120} label="RMT" value="92%" sub="sample" />
      <Kpi x={486} w={120} label="SOURCES" value="4" sub="unified" check />
      <Kpi
        x={614}
        w={122}
        label="EFFORT SAVED"
        value="~18 h"
        sub="per week"
        accent
        check
      />

      {/* CSAT trend */}
      <rect
        x={230}
        y={220}
        width={506}
        height={170}
        rx={14}
        className="s-tint"
      />
      <Label x={246} y={244} cls="s-micro">
        CSAT TREND · SAMPLE
      </Label>
      {[270, 310, 350].map((y) => (
        <line key={y} x1={246} y1={y} x2={720} y2={y} className="s-grid-line" />
      ))}
      <path
        d="M250 352 C 290 340, 320 346, 360 330 S 430 318, 470 308 S 540 300, 580 290 S 660 276, 716 268"
        pathLength={1}
        className="s-spark s-spark-ink s-draw"
      />
      <circle cx={716} cy={268} r={5} className="s-accent" />

      {/* RMT by month */}
      <rect
        x={230}
        y={404}
        width={506}
        height={172}
        rx={14}
        className="s-tint"
      />
      <Label x={246} y={428} cls="s-micro">
        RMT BY MONTH · SAMPLE
      </Label>
      <line x1={246} y1={548} x2={720} y2={548} className="s-axis-strong" />
      {rmt.map((v, i) => (
        <g key={i}>
          <rect
            x={256 + i * 38.5}
            y={548 - v * 96}
            width={22}
            height={v * 96}
            rx={5}
            className={i === 11 ? 's-accent s-grow' : 's-bar s-grow'}
            style={{ animationDelay: `${i * 0.05}s` }}
          />
          <Label x={267 + i * 38.5} y={566} cls="s-tick" anchor="middle">
            {months[i]}
          </Label>
        </g>
      ))}
    </Frame>
  );
}

// Field-monitoring console. Crofters has no published metrics, so every
// reading here is SAMPLE data and the scene says so on its face.
function Crofters({ uid }: SceneProps) {
  const sensors = [
    {
      y: 112,
      label: 'SOIL MOISTURE',
      value: '34%',
      d: 'M0 22C14 18 24 24 38 16S64 8 80 12S108 20 124 10S150 6 168 9',
    },
    {
      y: 214,
      label: 'AIR TEMP',
      value: '27°C',
      d: 'M0 14C16 16 28 10 42 12S70 22 86 18S112 8 128 12S152 18 168 15',
    },
    {
      y: 316,
      label: 'HUMIDITY',
      value: '68%',
      d: 'M0 18C18 20 30 12 46 14S74 6 90 10S118 18 134 14S156 10 168 12',
    },
  ];
  const chain = [
    { label: 'Harvested', state: 'Done' },
    { label: 'Graded', state: 'Done' },
    { label: 'Packed', state: 'In progress' },
    { label: 'Dispatched', state: 'Queued' },
  ];
  const clip = `feed-${uid}`;
  return (
    <Frame
      uid={uid}
      label="Sample-data illustration: a field-monitoring console with YOLO disease detection on a camera feed, IoT sensor readings and supply-chain status"
    >
      <defs>
        <clipPath id={clip}>
          <rect x={64} y={112} width={440} height={300} rx={14} />
        </clipPath>
        <linearGradient id={`${uid}-scrim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <Card uid={uid} x={40} y={40} w={720} h={560} r={24} />

      {/* Header */}
      <Chrome x={72} y={76} />
      <Label x={124} y={81} cls="s-label">
        Crofters · Field monitor
      </Label>
      <rect
        x={530}
        y={63}
        width={98}
        height={26}
        rx={13}
        className="s-warn-bg"
      />
      <Label x={579} y={80} cls="s-warn-text" anchor="middle">
        Sample data
      </Label>
      <rect x={638} y={63} width={98} height={26} rx={13} className="s-ok-bg" />
      <circle cx={656} cy={76} r={4} className="s-ok" />
      <Label x={668} y={81} cls="s-ok-text">
        Live feed
      </Label>

      {/* Camera feed: real photograph (tomato early blight, CC BY 2.0) with sample detections */}
      <g clipPath={`url(#${clip})`}>
        <rect x={64} y={112} width={440} height={300} className="s-feed-bg" />
        <image
          href="/images/crofters-field.webp"
          x={64}
          y={112}
          width={440}
          height={300}
          preserveAspectRatio="xMidYMid slice"
        />
        <rect
          x={64}
          y={112}
          width={440}
          height={300}
          fill={`url(#${uid}-scrim)`}
        />
      </g>
      {/* detection: early blight lesion, right leaf */}
      <rect x={402} y={280} width={96} height={56} rx={4} className="s-bbox" />
      <rect
        x={378}
        y={258}
        width={120}
        height={22}
        rx={4}
        className="s-bbox-tag"
      />
      <Label x={386} y={273} cls="s-btn s-btn-sm">
        Early blight · 0.91
      </Label>
      {/* detection: early blight lesion, left leaf */}
      <rect x={262} y={244} width={42} height={34} rx={4} className="s-bbox" />
      <rect
        x={222}
        y={222}
        width={120}
        height={22}
        rx={4}
        className="s-bbox-tag"
      />
      <Label x={230} y={237} cls="s-btn s-btn-sm">
        Early blight · 0.84
      </Label>
      {/* detection: healthy leaf */}
      <rect
        x={182}
        y={340}
        width={270}
        height={46}
        rx={4}
        className="s-bbox-ok"
      />
      <rect
        x={182}
        y={340}
        width={94}
        height={20}
        rx={4}
        className="s-bbox-ok-tag"
      />
      <Label x={190} y={354} cls="s-btn s-btn-sm s-on-light">
        Healthy · 0.97
      </Label>
      {/* feed chrome */}
      <rect
        x={78}
        y={124}
        width={112}
        height={22}
        rx={11}
        className="s-feed-chip"
      />
      <Label x={90} y={139} cls="s-feed-text">
        CAM 02 · PLOT B
      </Label>
      <Label x={80} y={160} cls="s-feed-text">
        YOLO · 3 objects · 2 classes
      </Label>
      <Label x={494} y={404} cls="s-feed-credit" anchor="end">
        Photo: Dwight Sipler · CC BY 2.0
      </Label>
      <circle cx={482} cy={135} r={4} className="s-rec" />

      {/* Sensors */}
      {sensors.map((s) => (
        <g key={s.label}>
          <rect
            x={520}
            y={s.y}
            width={216}
            height={90}
            rx={14}
            className="s-tint"
          />
          <Label x={534} y={s.y + 22} cls="s-micro">
            {s.label}
          </Label>
          <Label x={534} y={s.y + 54} cls="s-kpi">
            {s.value}
          </Label>
          <g transform={`translate(606 ${s.y + 30})`}>
            <path
              d={s.d}
              transform="scale(0.72 1)"
              className="s-spark s-spark-green s-spark-thin"
            />
          </g>
          <Label x={534} y={s.y + 78} cls="s-tiny">
            IoT sensor · last 24h
          </Label>
        </g>
      ))}

      {/* Supply chain */}
      <rect
        x={64}
        y={428}
        width={672}
        height={148}
        rx={14}
        className="s-tint"
      />
      <Label x={80} y={452} cls="s-micro">
        SUPPLY CHAIN · BATCH 14
      </Label>
      <line x1={112} y1={502} x2={640} y2={502} className="s-axis-strong" />
      <line x1={112} y1={502} x2={464} y2={502} className="s-progress" />
      {chain.map((c, i) => {
        const cx = 112 + i * 176;
        const done = c.state === 'Done';
        const now = c.state === 'In progress';
        return (
          <g key={c.label}>
            <circle
              cx={cx}
              cy={502}
              r={9}
              className={
                done ? 's-node-done' : now ? 's-node-now' : 's-node-todo'
              }
            />
            {done && (
              <path d={`M${cx - 4} 502l3 3 5-6`} className="s-node-check" />
            )}
            <Label x={cx} y={534} cls="s-row" anchor="middle">
              {c.label}
            </Label>
            <Label x={cx} y={554} cls="s-tiny" anchor="middle">
              {c.state}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

// Validation-report interface. Every figure shown is verified and published:
// ₹8.84 Cr reported vs ₹11.72 Cr latest-month, 133,989 rows, BOM gaps in ~half of
// FG codes. The ₹2.88 Cr gap and +32.6% are arithmetic on those two figures.
const CR = 27.5; // px per ₹1 Cr on the valuation chart
const X0 = 88;
const REPORTED = 8.84;
const ACTUAL = 11.72;

function Audit({ uid }: SceneProps) {
  const kpis = [
    {
      x: 64,
      label: 'ROWS RECONCILED',
      value: '133,989',
      sub: 'against source data',
    },
    { x: 234, label: 'REPORTED', value: '₹8.84 Cr', warn: 'Mixed periods' },
    { x: 404, label: 'LATEST MONTH', value: '₹11.72 Cr', sub: 'from source' },
    {
      x: 574,
      label: 'UNDERSTATED BY',
      value: '₹2.88 Cr',
      sub: '+32.6% vs reported',
      accent: true,
    },
  ];
  const findings = [
    {
      y: 506,
      finding: 'Inventory total mixes valuation periods',
      scope: 'Management dashboard',
      sev: 'High',
    },
    {
      y: 534,
      finding: 'BOM integrity gaps',
      scope: '~50% of FG codes',
      sev: 'High',
    },
    {
      y: 562,
      finding: 'Row-level reconciliation complete',
      scope: '133,989 rows',
      sev: 'Pass',
    },
  ];
  const rEnd = X0 + REPORTED * CR;
  const aEnd = X0 + ACTUAL * CR;
  return (
    <Frame
      uid={uid}
      label="Validation report: dashboard showed ₹8.84 Cr inventory; the latest-month figure from 133,989 source rows was ₹11.72 Cr. BOM integrity gaps in about half of finished-goods codes."
    >
      <Card uid={uid} x={40} y={40} w={720} h={560} r={24} />

      {/* Header */}
      <Chrome x={72} y={76} />
      <Label x={124} y={81} cls="s-label">
        Inventory dashboard · Validation report
      </Label>
      <rect
        x={630}
        y={63}
        width={106}
        height={26}
        rx={13}
        className="s-ok-bg"
      />
      <circle cx={648} cy={76} r={4} className="s-ok" />
      <Label x={660} y={81} cls="s-ok-text">
        Validated
      </Label>
      <Label x={64} y={116} cls="s-tab s-tab-active">
        Summary
      </Label>
      <rect
        x={64}
        y={124}
        width={58}
        height={2}
        rx={1}
        className="s-ink-fill"
      />
      <Label x={146} y={116} cls="s-tab">
        Reconciliation
      </Label>
      <Label x={250} y={116} cls="s-tab">
        BOM integrity
      </Label>
      <line x1={40} y1={126} x2={760} y2={126} className="s-axis" />

      {/* KPI strip */}
      {kpis.map((k) => (
        <g key={k.label}>
          <rect
            x={k.x}
            y={142}
            width={162}
            height={98}
            rx={14}
            className={k.accent ? 's-accent-soft' : 's-tint'}
          />
          <Label x={k.x + 14} y={166} cls="s-micro">
            {k.label}
          </Label>
          <Label
            x={k.x + 14}
            y={200}
            cls={k.accent ? 's-kpi s-kpi-accent' : 's-kpi'}
          >
            {k.value}
          </Label>
          {k.warn ? (
            <>
              <rect
                x={k.x + 14}
                y={212}
                width={96}
                height={20}
                rx={10}
                className="s-warn-bg"
              />
              <Label x={k.x + 24} y={226} cls="s-warn-text">
                {k.warn}
              </Label>
            </>
          ) : (
            <Label x={k.x + 14} y={226} cls="s-tiny">
              {k.sub}
            </Label>
          )}
        </g>
      ))}

      {/* Valuation comparison */}
      <rect
        x={64}
        y={256}
        width={420}
        height={186}
        rx={14}
        className="s-tint"
      />
      <Label x={80} y={280} cls="s-micro">
        INVENTORY VALUATION · ₹ CR
      </Label>
      <Label x={X0} y={304} cls="s-tiny">
        Reported on dashboard · mixed periods
      </Label>
      <rect
        x={X0}
        y={312}
        width={REPORTED * CR}
        height={20}
        rx={4}
        className="s-bar"
      />
      <Label x={rEnd + 8} y={327} cls="s-value">
        8.84
      </Label>
      <Label x={X0} y={356} cls="s-tiny">
        Latest month · from source
      </Label>
      <rect
        x={X0}
        y={364}
        width={ACTUAL * CR}
        height={20}
        rx={4}
        className="s-ink-fill"
      />
      {/* The understated portion */}
      <rect
        x={rEnd}
        y={364}
        width={aEnd - rEnd}
        height={20}
        className="s-accent"
      />
      <rect
        x={aEnd - 4}
        y={364}
        width={4}
        height={20}
        rx={2}
        className="s-accent"
      />
      <Label x={aEnd + 8} y={379} cls="s-value">
        11.72
      </Label>
      <line x1={rEnd} y1={308} x2={rEnd} y2={392} className="s-guide" />
      <Label x={rEnd + 6} y={406} cls="s-gap-text">
        ₹2.88 Cr gap
      </Label>
      {[0, 4, 8, 12].map((v) => (
        <g key={v}>
          <line
            x1={X0 + v * CR}
            y1={414}
            x2={X0 + v * CR}
            y2={418}
            className="s-axis"
          />
          <Label x={X0 + v * CR} y={432} cls="s-tick" anchor="middle">
            {v}
          </Label>
        </g>
      ))}

      {/* BOM integrity */}
      <rect
        x={500}
        y={256}
        width={236}
        height={186}
        rx={14}
        className="s-tint"
      />
      <Label x={516} y={280} cls="s-micro">
        BOM INTEGRITY
      </Label>
      <circle cx={560} cy={360} r={40} className="s-ring s-ring-light" />
      <circle
        cx={560}
        cy={360}
        r={40}
        className="s-ring-fill"
        pathLength={100}
        strokeDasharray="50 100"
        transform="rotate(-90 560 360)"
      />
      <Label x={614} y={356} cls="s-kpi">
        ~½
      </Label>
      <Label x={614} y={378} cls="s-tiny">
        of finished-goods
      </Label>
      <Label x={614} y={394} cls="s-tiny">
        codes have gaps
      </Label>

      {/* Findings */}
      <Label x={84} y={476} cls="s-micro">
        FINDING
      </Label>
      <Label x={420} y={476} cls="s-micro">
        SCOPE
      </Label>
      <Label x={640} y={476} cls="s-micro">
        SEVERITY
      </Label>
      {findings.map((f) => (
        <g key={f.finding}>
          <line
            x1={64}
            y1={f.y - 18}
            x2={736}
            y2={f.y - 18}
            className="s-axis"
          />
          <Label x={84} y={f.y} cls="s-row">
            {f.finding}
          </Label>
          <Label x={420} y={f.y} cls="s-tiny">
            {f.scope}
          </Label>
          <rect
            x={640}
            y={f.y - 14}
            width={52}
            height={20}
            rx={10}
            className={f.sev === 'Pass' ? 's-ok-bg' : 's-warn-bg'}
          />
          <Label
            x={666}
            y={f.y}
            cls={
              f.sev === 'Pass'
                ? 's-ok-text s-pill-text'
                : 's-warn-text s-pill-text'
            }
            anchor="middle"
          >
            {f.sev}
          </Label>
        </g>
      ))}
    </Frame>
  );
}

function Operations({ uid }: SceneProps) {
  const cols = 12;
  return (
    <Frame
      uid={uid}
      label="Illustration: profitability across locations, reconciled month by month"
    >
      <Card uid={uid} x={90} y={120} w={620} h={400} r={24} />
      <Label x={122} y={162} cls="s-micro">
        INVOICES ↔ LEDGER
      </Label>
      {Array.from({ length: 5 }, (_, r) => (
        <g key={r}>
          <Label x={122} y={214 + r * 56} cls="s-small">
            L{r + 1}
          </Label>
          {Array.from({ length: cols }, (_, c) => (
            <rect
              key={c}
              x={160 + c * 44}
              y={194 + r * 56}
              width={36}
              height={36}
              rx={8}
              className={r === 2 && c === 8 ? 's-accent' : 's-cell'}
              opacity={
                r === 2 && c === 8
                  ? 1
                  : 0.22 + (((r * 7 + c * 5) % 9) / 9) * 0.7
              }
            />
          ))}
        </g>
      ))}
    </Frame>
  );
}

function Folo({ uid }: SceneProps) {
  return (
    <Frame
      uid={uid}
      label="Illustration: a neobank app with a score and an AI assistant"
    >
      <Card uid={uid} x={270} y={60} w={260} h={540} r={40} cls="s-ink-card" />
      <rect
        x={360}
        y={78}
        width={80}
        height={10}
        rx={5}
        className="s-on-ink-dim"
      />
      <Label x={300} y={140} cls="s-micro s-on-ink-mute">
        FOLO SCORE
      </Label>
      <circle cx={400} cy={230} r={64} className="s-ring s-ring-dark" />
      <circle
        cx={400}
        cy={230}
        r={64}
        className="s-ring-fill"
        pathLength={100}
        strokeDasharray="64 100"
        transform="rotate(-90 400 230)"
      />
      <Skel x={360} y={224} w={80} h={14} cls="s-skel-light" />
      <rect
        x={300}
        y={330}
        width={200}
        height={56}
        rx={16}
        className="s-on-ink-dim"
      />
      <Label x={318} y={364} cls="s-small s-on-ink">
        Auto-Skim savings
      </Label>
      <rect
        x={300}
        y={400}
        width={200}
        height={84}
        rx={16}
        className="s-accent"
      />
      <Label x={318} y={430} cls="s-btn">
        Mitra · AI assistant
      </Label>
      <Skel x={318} y={446} w={150} cls="s-skel-light" />
      <Skel x={318} y={462} w={110} cls="s-skel-light" />
    </Frame>
  );
}

function PetPal({ uid }: SceneProps) {
  const people = [
    { x: 240, y: 230, r: 58 },
    { x: 400, y: 190, r: 72 },
    { x: 560, y: 250, r: 54 },
    { x: 320, y: 400, r: 50 },
    { x: 490, y: 410, r: 62 },
  ];
  return (
    <Frame uid={uid} label="Illustration: a community of pet owners">
      {people.map((p, i) => (
        <g key={i}>
          <circle
            cx={p.x}
            cy={p.y}
            r={p.r}
            className="s-card"
            filter={`url(#sh-${uid})`}
          />
          <circle
            cx={p.x}
            cy={p.y - p.r * 0.15}
            r={p.r * 0.32}
            className={i === 1 ? 's-accent-soft' : 's-tint'}
          />
          <rect
            x={p.x - p.r * 0.45}
            y={p.y + p.r * 0.28}
            width={p.r * 0.9}
            height={p.r * 0.18}
            rx={p.r * 0.09}
            className="s-skel"
          />
        </g>
      ))}
      <rect
        x={300}
        y={505}
        width={200}
        height={44}
        rx={22}
        className="s-ink-fill"
      />
      <Label x={400} y={533} cls="s-btn" anchor="middle">
        Community
      </Label>
    </Frame>
  );
}

const scenes: Record<VisualKind, (p: SceneProps) => ReactNode> = {
  agents: Agents,
  zerohuman: ZeroHuman,
  procurement: Procurement,
  crofters: Crofters,
  compliance: Compliance,
  dashboard: Dashboard,
  audit: Audit,
  operations: Operations,
  folo: Folo,
  petpal: PetPal,
};

export default function ProjectVisual({
  kind,
  uid,
  tone,
}: {
  kind: VisualKind;
  uid: string;
  tone: string;
}) {
  const Scene = scenes[kind];
  return (
    <div className={`pv pv-tone-${tone}`}>
      <Scene uid={uid} />
    </div>
  );
}
