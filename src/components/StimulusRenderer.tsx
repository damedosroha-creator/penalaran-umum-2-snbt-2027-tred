import { useState } from 'react';
import {
  LineChartStimulusData,
  PieChartStimulusData,
  StimulusVisual,
  TableStimulusData,
} from '../types/quiz';

interface StimulusRendererProps {
  visual: StimulusVisual;
}

export function StimulusRenderer({ visual }: StimulusRendererProps) {
  if (visual.type === 'line_chart') {
    return <LineChartView data={visual} />;
  }
  if (visual.type === 'pie_chart') {
    return <PieChartView data={visual} />;
  }
  return <TableView data={visual} />;
}

function LineChartView({ data }: { data: LineChartStimulusData }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 620;
  const height = 310;
  const padLeft = 64;
  const padRight = 32;
  const padTop = 26;
  const padBottom = 50;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const yMax = 600;
  const yTicks = [0, 100, 200, 300, 400, 500, 600];

  const getX = (idx: number) => {
    const count = data.points.length;
    if (count <= 1) return padLeft + plotW / 2;
    return padLeft + (idx / (count - 1)) * plotW;
  };

  const getY = (val: number) => padTop + plotH - (val / yMax) * plotH;

  const incomePath = data.points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(p.income)}`)
    .join(' ');
  const expensePath = data.points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(p.expense)}`)
    .join(' ');

  const activePoint = hoveredIdx !== null ? data.points[hoveredIdx] : null;

  return (
    <figure className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <figcaption className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900">{data.title}</h3>
          <p className="text-xs text-slate-600">{data.subtitle}</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-700 pt-1 sm:pt-0">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-blue-700" aria-hidden="true" />
            Pemasukan
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-orange-500" aria-hidden="true" />
            Pengeluaran
          </span>
        </div>
      </figcaption>

      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={`${data.title}. ${data.points
            .map(
              (p) =>
                `${p.label}: pemasukan ${p.income} ribu, pengeluaran ${p.expense} ribu`
            )
            .join('; ')}`}
        >
          {/* Horizontal grid lines */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke={tick === 0 ? '#94a3b8' : '#e2e8f0'}
                  strokeWidth={tick === 0 ? 1.5 : 1}
                  strokeDasharray={tick === 0 ? undefined : '4 4'}
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-600 font-mono text-[11px] tabular-nums"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Y axis unit label */}
          <text
            x={16}
            y={padTop + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${padTop + plotH / 2})`}
            className="fill-slate-600 text-[11px] font-medium"
          >
            {data.yUnitLabel}
          </text>

          {/* X axis labels & hover guideline */}
          {data.points.map((pt, i) => {
            const x = getX(i);
            const isHovered = hoveredIdx === i;
            return (
              <g key={pt.week}>
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={padTop + plotH}
                  stroke={isHovered ? '#0891b2' : '#f1f5f9'}
                  strokeWidth={isHovered ? 1.5 : 1}
                />
                <text
                  x={x}
                  y={padTop + plotH + 20}
                  textAnchor="middle"
                  className={`font-mono text-[12px] tabular-nums ${
                    isHovered ? 'fill-cyan-700 font-semibold' : 'fill-slate-700'
                  }`}
                >
                  {pt.week}
                </text>
              </g>
            );
          })}

          <text
            x={padLeft + plotW / 2}
            y={height - 8}
            textAnchor="middle"
            className="fill-slate-600 text-[12px] font-medium"
          >
            {data.xAxisLabel}
          </text>

          {/* Series lines */}
          <path
            d={incomePath}
            fill="none"
            stroke="#1d4ed8"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={expensePath}
            fill="none"
            stroke="#f97316"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data markers */}
          {data.points.map((pt, i) => {
            const x = getX(i);
            const yInc = getY(pt.income);
            const yExp = getY(pt.expense);
            const isHovered = hoveredIdx === i;
            return (
              <g
                key={`pts-${pt.week}`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setHoveredIdx(hoveredIdx === i ? null : i)}
              >
                {/* Invisible wide hit area */}
                <rect
                  x={x - plotW / (data.points.length * 2)}
                  y={padTop}
                  width={plotW / data.points.length}
                  height={plotH + 26}
                  fill="transparent"
                />
                <rect
                  x={x - (isHovered ? 6 : 4.5)}
                  y={yInc - (isHovered ? 6 : 4.5)}
                  width={isHovered ? 12 : 9}
                  height={isHovered ? 12 : 9}
                  rx={2}
                  fill="#1d4ed8"
                  stroke="#ffffff"
                  strokeWidth={2}
                />
                <circle
                  cx={x}
                  cy={yExp}
                  r={isHovered ? 6.5 : 5}
                  fill="#f97316"
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              </g>
            );
          })}
        </svg>

        {/* Compact inline readout bar */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs text-slate-700">
          {activePoint ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono tabular-nums">
              <span className="font-semibold text-slate-900">{activePoint.label}</span>
              <span className="text-blue-700">
                Pemasukan: Rp{activePoint.income} rb
              </span>
              <span className="text-orange-600">
                Pengeluaran: Rp{activePoint.expense} rb
              </span>
              <span className="text-slate-600">
                Selisih:{' '}
                {activePoint.income - activePoint.expense >= 0 ? '+' : ''}
                {activePoint.income - activePoint.expense} rb
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tabular-nums text-slate-600">
              {data.points.map((p) => (
                <button
                  key={p.week}
                  type="button"
                  onClick={() => setHoveredIdx(p.week - 1)}
                  className="hover:text-blue-700 transition-colors cursor-pointer"
                >
                  M{p.week}: {p.income}/{p.expense}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </figure>
  );
}

function PieChartView({ data }: { data: PieChartStimulusData }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const cx = 140;
  const cy = 140;
  const r = 108;

  let cumulative = 0;
  const slices = data.slices.map((slice, idx) => {
    const startAngle = (cumulative / 100) * Math.PI * 2 - Math.PI / 2;
    cumulative += slice.percentage;
    const endAngle = (cumulative / 100) * Math.PI * 2 - Math.PI / 2;
    const midAngle = (startAngle + endAngle) / 2;

    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = slice.percentage > 50 ? 1 : 0;

    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const labelX = cx + r * 0.64 * Math.cos(midAngle);
    const labelY = cy + r * 0.64 * Math.sin(midAngle);

    return {
      ...slice,
      idx,
      d,
      labelX,
      labelY,
      studentCount: Math.round((slice.percentage / 100) * data.totalValue),
    };
  });

  const active = hoveredIdx !== null ? slices[hoveredIdx] : null;

  return (
    <figure className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <figcaption className="mb-4">
        <h3 className="text-base font-bold text-slate-900">{data.title}</h3>
        <p className="text-xs text-slate-600">
          {data.subtitle} · {data.totalLabel}:{' '}
          <span className="font-mono font-semibold tabular-nums text-slate-900">
            {data.totalValue} orang
          </span>
        </p>
      </figcaption>

      <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[260px_1fr]">
        <div className="mx-auto w-full max-w-[260px]">
          <svg
            viewBox="0 0 280 280"
            className="h-auto w-full select-none"
            role="img"
            aria-label={`${data.title}. ${data.slices
              .map((s) => `${s.label} ${s.percentage} persen`)
              .join(', ')}`}
          >
            {slices.map((s) => {
              const isHovered = hoveredIdx === s.idx;
              return (
                <g
                  key={s.label}
                  className="cursor-pointer transition-transform duration-150"
                  style={{
                    transformOrigin: `${cx}px ${cy}px`,
                    transform: isHovered ? 'scale(1.035)' : 'scale(1)',
                  }}
                  onMouseEnter={() => setHoveredIdx(s.idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setHoveredIdx(isHovered ? null : s.idx)}
                >
                  <path
                    d={s.d}
                    fill={s.color}
                    stroke="#ffffff"
                    strokeWidth={2.5}
                  />
                  <text
                    x={s.labelX}
                    y={s.labelY + 4}
                    textAnchor="middle"
                    className="fill-white font-mono text-[12px] font-semibold tabular-nums pointer-events-none"
                  >
                    {s.percentage}%
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-col gap-2">
          {slices.map((s) => {
            const isHovered = hoveredIdx === s.idx;
            return (
              <button
                key={s.label}
                type="button"
                onMouseEnter={() => setHoveredIdx(s.idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setHoveredIdx(isHovered ? null : s.idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                  isHovered
                    ? 'border-cyan-500 bg-white text-slate-900'
                    : 'border-slate-200 bg-white/80 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <span
                    className="inline-block h-3 w-3 shrink-0 rounded-xs"
                    style={{ backgroundColor: s.color }}
                    aria-hidden="true"
                  />
                  {s.label}
                </span>
                <span className="font-mono text-xs font-semibold tabular-nums text-slate-900">
                  {s.percentage}%
                </span>
              </button>
            );
          })}

          <div className="mt-1 text-xs text-slate-600">
            {active
              ? `${active.label}: ${active.percentage}% dari total peserta (${data.totalValue} siswa).`
              : 'Ketuk salah satu kategori untuk menyorot porsinya pada diagram.'}
          </div>
        </div>
      </div>
    </figure>
  );
}

function TableView({ data }: { data: TableStimulusData }) {
  return (
    <figure className="mt-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <figcaption className="mb-3">
        <h3 className="text-base font-bold text-slate-900">{data.title}</h3>
        {data.caption && (
          <p className="mt-0.5 text-xs text-slate-600">{data.caption}</p>
        )}
      </figcaption>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[320px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-slate-900 bg-slate-900 text-white">
              {data.headers.map((head, idx) => (
                <th
                  key={head}
                  className={`px-4 py-3 font-semibold ${
                    idx === 0 ? 'rounded-tl-lg text-left' : 'text-center'
                  } ${idx === data.headers.length - 1 ? 'rounded-tr-lg' : ''}`}
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {data.rows.map((row, rIdx) => (
              <tr
                key={`${String(row[0])}-${rIdx}`}
                className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/80'}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={`${rIdx}-${cIdx}`}
                    className={`px-4 py-3 ${
                      cIdx === 0
                        ? 'font-semibold text-slate-900'
                        : 'text-center font-mono tabular-nums text-slate-800'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
