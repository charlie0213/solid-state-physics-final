import React, { useState, useMemo, useId } from 'react';
import { SlidersHorizontal } from 'lucide-react';

function FermiDiracWidget() {
  const [temp, setTemp] = useState(300);
  const EF = 5.0; // eV typical metal
  const kB = 8.617e-5; // eV/K
  const kBT = kB * temp;

  const { pathD, fillD } = useMemo(() => {
    const W = 520;
    const H = 200;
    const padL = 48;
    const padR = 20;
    const padT = 18;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const Emax = 8.0;

    const pts = [];
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const E = (i / steps) * Emax;
      let f;
      if (temp <= 1) {
        f = E < EF ? 1 : E === EF ? 0.5 : 0;
      } else {
        const x = (E - EF) / (kB * temp);
        f = x > 40 ? 0 : x < -40 ? 1 : 1 / (Math.exp(x) + 1);
      }
      const xPx = padL + (E / Emax) * plotW;
      const yPx = padT + (1 - f) * plotH;
      pts.push([xPx, yPx]);
    }
    const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const baseY = padT + plotH;
    const fill = `${d} L${(padL + plotW).toFixed(1)},${baseY} L${padL},${baseY} Z`;
    return { pathD: d, fillD: fill };
  }, [temp]);

  const efX = 48 + (EF / 8.0) * (520 - 68);
  const bandHalfPx = Math.min(180, ((2 * kBT) / 8.0) * (520 - 68));
  const fracExcited = ((kBT / EF) * 100).toFixed(2);

  return (
    <div className="widget-card">
      <div className="widget-head">
        <span className="widget-title">
          <SlidersHorizontal size={15} /> 互動實驗 1：費米-狄拉克分佈 f(E, T)
        </span>
        <span className="widget-badge">T = {temp} K</span>
      </div>
      <div className="widget-controls">
        <label className="widget-slider-label">
          <span>溫度 T（K）：</span>
          <input
            type="range"
            min="0"
            max="5000"
            step="50"
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
          />
        </label>
        <div className="widget-presets">
          {[0, 300, 1000, 3000].map((v) => (
            <button
              key={v}
              type="button"
              className={`widget-chip ${temp === v ? 'active' : ''}`}
              onClick={() => setTemp(v)}
            >
              {v} K
            </button>
          ))}
        </div>
      </div>
      <div className="diagram-box">
        <svg viewBox="0 0 520 200" width="100%">
          <rect
            x={Math.max(48, efX - bandHalfPx)}
            y="18"
            width={Math.min(452, Math.max(2, bandHalfPx * 2))}
            height="148"
            fill="#fef3c7"
            opacity="0.85"
          />
          <path d={fillD} fill="#3451d1" opacity="0.14" />
          <path d={pathD} fill="none" stroke="#3451d1" strokeWidth="2.8" />
          <line x1={efX} y1="18" x2={efX} y2="166" stroke="#dc2626" strokeDasharray="4 4" strokeWidth="1.6" />
          <text x={efX} y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
            E<tspan dy="2" fontSize="8.5">F</tspan><tspan dy="-2"> = 5.0 eV</tspan>
          </text>
          <line x1="48" y1="92" x2={efX} y2="92" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="48" y1="166" x2="500" y2="166" stroke="#334155" strokeWidth="1.5" />
          <line x1="48" y1="18" x2="48" y2="166" stroke="#334155" strokeWidth="1.5" />
          <text x="40" y="24" textAnchor="end" fontSize="11" fill="#334155">1.0</text>
          <text x="40" y="96" textAnchor="end" fontSize="11" fill="#334155">0.5</text>
          <text x="40" y="168" textAnchor="end" fontSize="11" fill="#334155">0</text>
          <text x="274" y="191" textAnchor="middle" fontSize="12" fill="#334155">能量 E (eV)</text>
          <text x="14" y="94" textAnchor="middle" fontSize="12" fill="#334155" transform="rotate(-90 14 94)">
            f(E)
          </text>
        </svg>
      </div>
      <div className="widget-insight">
        目前熱能量 <strong>k<sub>B</sub>T = {(kBT * 1000).toFixed(1)} meV</strong>（約佔 E<sub>F</sub> 的{' '}
        <strong>{fracExcited}%</strong>）。黃色區塊是真正能被熱激發的電子範圍（±2 k<sub>B</sub>T），
        所以在室溫 300 K 時只有極少數靠近 E<sub>F</sub> 的電子能動，這就是電子熱容量遠小於古典預測的原因！
      </div>
    </div>
  );
}

function DosDimensionsWidget() {
  const [dim, setDim] = useState(3);
  const clipId = useId();

  const info = {
    1: {
      label: '1D 一維導線',
      formula: 'D(E) ∝ E^(-1/2)',
      desc: '低能量附近狀態密度反而發散（Van Hove 奇點），能量越高每單位能量能塞的狀態越少。',
      d: 'M 56,24 Q 72,110 140,128 T 490,152',
      startX: 56,
    },
    2: {
      label: '2D 二維量子井',
      formula: 'D(E) = 常數 (m*/πħ²)',
      desc: '在單一子能帶內狀態密度與能量無關，呈現平坦的階梯形，是半導體量子井的經典特徵。',
      d: 'M 48,86 L 490,86',
      startX: 48,
    },
    3: {
      label: '3D 三維塊材金屬',
      formula: 'D(E) ∝ E^(1/2)',
      desc: '從 0 開始隨能量平方根增加，高能量處能容納的電子狀態越多，費米球體積隨 k³ 成長。',
      d: 'M 48,166 Q 130,96 270,66 T 490,34',
      startX: 48,
    },
  }[dim];

  return (
    <div className="widget-card">
      <div className="widget-head">
        <span className="widget-title">
          <SlidersHorizontal size={15} /> 互動實驗 2：1D / 2D / 3D 狀態密度 D(E) 比較
        </span>
        <span className="widget-badge">{info.formula}</span>
      </div>
      <div className="widget-presets" style={{ marginBottom: 10 }}>
        {[1, 2, 3].map((d) => (
          <button
            key={d}
            type="button"
            className={`widget-chip ${dim === d ? 'active' : ''}`}
            onClick={() => setDim(d)}
          >
            {d}D 系統
          </button>
        ))}
      </div>
      <div className="diagram-box">
        <svg viewBox="0 0 520 198" width="100%">
          <defs>
            <clipPath id={clipId}>
              <rect x="48" y="0" width="272" height="166" />
            </clipPath>
          </defs>
          <path
            d={`${info.d} L 490,166 L ${info.startX},166 Z`}
            clipPath={`url(#${clipId})`}
            fill="#0f766e"
            opacity="0.22"
          />
          <path d={info.d} fill="none" stroke="#0f766e" strokeWidth="3" />
          <line x1="320" y1="22" x2="320" y2="166" stroke="#dc2626" strokeDasharray="4 4" strokeWidth="1.6" />
          <text x="320" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
            T = 0 時填滿至 E<tspan dy="2" fontSize="8.5">F</tspan>
          </text>
          <line x1="48" y1="166" x2="500" y2="166" stroke="#334155" strokeWidth="1.5" />
          <line x1="48" y1="18" x2="48" y2="166" stroke="#334155" strokeWidth="1.5" />
          <text x="274" y="190" textAnchor="middle" fontSize="12" fill="#334155">能量 E</text>
          <text x="16" y="96" textAnchor="middle" fontSize="12" fill="#334155" transform="rotate(-90 16 96)">
            D(E)
          </text>
        </svg>
      </div>
      <div className="widget-insight">
        <strong>{info.label}</strong>（{info.formula}）：{info.desc}
      </div>
    </div>
  );
}

function BandGapWidget() {
  const [uVal, setUVal] = useState(1.2);
  const [scheme, setScheme] = useState('extended');

  const W = 520;
  const H = 220;
  const cx = 260;
  const baseY = 186;
  const scaleX = 110; // k in units of pi/a

  const paths = useMemo(() => {
    const mk = (kStart, kEnd, sign, fold = (k) => Math.abs(k)) => {
      const pts = [];
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const k = kStart + (i / steps) * (kEnd - kStart);
        const q = fold(k);
        const e1 = 0.55 * q * q;
        const e2 = 0.55 * (q - 2) * (q - 2);
        const avg = 0.5 * (e1 + e2);
        const diff = 0.5 * (e1 - e2);
        const E = avg + sign * Math.sqrt(diff * diff + (uVal * 0.28) ** 2);
        const x = cx + k * scaleX;
        const y = baseY - E * 58;
        pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };
    if (scheme === 'reduced') {
      return [
        { d: mk(-1, 1, -1), color: '#3451d1' },
        { d: mk(-1, 1, 1), color: '#dc2626' },
      ];
    }
    return [
      { d: mk(-1, 1, -1), color: '#3451d1' },
      { d: mk(1, 2, 1), color: '#dc2626' },
      { d: mk(-2, -1, 1), color: '#dc2626' },
    ];
  }, [uVal, scheme]);

  return (
    <div className="widget-card">
      <div className="widget-head">
        <span className="widget-title">
          <SlidersHorizontal size={15} /> 互動實驗 3：週期位能打開能隙 E<sub>g</sub> = 2|U<sub>G</sub>|
        </span>
        <span className="widget-badge">|U<sub>G</sub>| = {uVal.toFixed(1)} eV</span>
      </div>
      <div className="widget-controls">
        <label className="widget-slider-label">
          <span>位能傅立葉係數 |U<sub>G</sub>|：</span>
          <input
            type="range"
            min="0"
            max="2.5"
            step="0.1"
            value={uVal}
            onChange={(e) => setUVal(Number(e.target.value))}
          />
        </label>
        <div className="widget-presets">
          <button
            type="button"
            className={`widget-chip ${scheme === 'extended' ? 'active' : ''}`}
            onClick={() => setScheme('extended')}
          >
            Extended Zone
          </button>
          <button
            type="button"
            className={`widget-chip ${scheme === 'reduced' ? 'active' : ''}`}
            onClick={() => setScheme('reduced')}
          >
            Reduced Zone
          </button>
        </div>
      </div>
      <div className="diagram-box">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%">
          <rect x={cx - scaleX} y="16" width={scaleX * 2} height="170" fill="#dbeafe" opacity="0.38" />
          <line x1={cx - scaleX} y1="16" x2={cx - scaleX} y2="186" stroke="#64748b" strokeDasharray="4 4" />
          <line x1={cx + scaleX} y1="16" x2={cx + scaleX} y2="186" stroke="#64748b" strokeDasharray="4 4" />
          {paths.map((p, i) => (
            <path key={i} d={p.d} fill="none" stroke={p.color} strokeWidth="2.8" />
          ))}
          <line x1="28" y1={baseY} x2="492" y2={baseY} stroke="#334155" strokeWidth="1.5" />
          <line x1={cx} y1="16" x2={cx} y2={baseY} stroke="#334155" strokeWidth="1.5" />
          <text x={cx - scaleX} y="203" textAnchor="middle" fontSize="11" fill="#334155">-π/a</text>
          <text x={cx} y="203" textAnchor="middle" fontSize="11" fill="#334155">0</text>
          <text x={cx + scaleX} y="203" textAnchor="middle" fontSize="11" fill="#334155">+π/a</text>
          <text x="488" y="180" textAnchor="end" fontSize="12" fill="#334155">k</text>
          <text x={cx + 8} y="28" fontSize="12" fill="#334155">E</text>
        </svg>
      </div>
      <div className="widget-insight">
        {uVal === 0
          ? '目前 |U_G| = 0（自由電子模型）：能量拋物線連續無間隙，布里淵區邊界沒有打開能隙。'
          : `目前能隙大小 E_g = 2|U_G| = ${(uVal * 2).toFixed(1)} eV（若位能寫成 U(x) = −U cos(2πx/a)，則傅立葉係數 |U_G| = U/2，故 E_g = U，兩者符號定義等價）。在 k = ±π/a 處發生布拉格反射形成駐波，兩側對稱打開能隙。`}
      </div>
    </div>
  );
}

function SemiconductorDopingWidget() {
  const [mode, setMode] = useState('intrinsic');
  const [temp, setTemp] = useState(300);

  let efRatio = 0.5;
  if (mode === 'n') {
    efRatio = Math.max(0.54, 0.9 - (temp - 100) / 1400);
  } else if (mode === 'p') {
    efRatio = Math.min(0.46, 0.1 + (temp - 100) / 1400);
  }

  const cbY = 58;
  const vbY = 148;
  const efY = vbY - efRatio * (vbY - cbY);
  const thermalPairs = Math.min(4, Math.max(1, Math.round(temp / 200)));

  // Maintain qualitative mass-action law (n * p = const):
  // when majority rises, minority shrinks compared to intrinsic.
  const nCount = mode === 'n' ? thermalPairs + 4 : mode === 'p' ? 1 : thermalPairs;
  const pCount = mode === 'p' ? thermalPairs + 4 : mode === 'n' ? 1 : thermalPairs;

  return (
    <div className="widget-card">
      <div className="widget-head">
        <span className="widget-title">
          <SlidersHorizontal size={15} /> 互動實驗 4：半導體摻雜與費米能階 E<sub>F</sub> 移動
        </span>
        <span className="widget-badge">T = {temp} K</span>
      </div>
      <div className="widget-controls">
        <div className="widget-presets">
          {[
            { k: 'intrinsic', label: '本徵 (Intrinsic)' },
            { k: 'n', label: 'n-type（施體 Donor）' },
            { k: 'p', label: 'p-type（受體 Acceptor）' },
          ].map((item) => (
            <button
              key={item.k}
              type="button"
              className={`widget-chip ${mode === item.k ? 'active' : ''}`}
              onClick={() => setMode(item.k)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="widget-slider-label">
          <span>溫度 T：</span>
          <input
            type="range"
            min="100"
            max="800"
            step="50"
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="diagram-box">
        <svg viewBox="0 0 520 210" width="100%">
          <rect x="60" y="18" width="400" height="40" fill="#dbeafe" stroke="#3451d1" rx="6" />
          <text x="72" y="42" fontSize="12" fontWeight="700" fill="#1e40af">
            導帶 Conduction Band (E<tspan dy="2" fontSize="9">c</tspan><tspan dy="-2">)</tspan>
          </text>
          <rect x="60" y="148" width="400" height="42" fill="#fee2e2" stroke="#dc2626" rx="6" />
          <text x="72" y="173" fontSize="12" fontWeight="700" fill="#991b1b">
            價帶 Valence Band (E<tspan dy="2" fontSize="9">v</tspan><tspan dy="-2">)</tspan>
          </text>
          {mode === 'n' && (
            <>
              <line x1="60" y1="74" x2="460" y2="74" stroke="#0f766e" strokeDasharray="6 4" strokeWidth="2" />
              <text x="454" y="70" textAnchor="end" fontSize="11" fontWeight="700" fill="#0f766e">
                Donor 能階 E<tspan dy="2" fontSize="8.5">d</tspan>
              </text>
            </>
          )}
          {mode === 'p' && (
            <>
              <line x1="60" y1="132" x2="460" y2="132" stroke="#9333ea" strokeDasharray="6 4" strokeWidth="2" />
              <text x="454" y="128" textAnchor="end" fontSize="11" fontWeight="700" fill="#7e22ce">
                Acceptor 能階 E<tspan dy="2" fontSize="8.5">a</tspan>
              </text>
            </>
          )}
          <line x1="60" y1={efY} x2="460" y2={efY} stroke="#d97706" strokeWidth="2.6" />
          <text x="468" y={efY + 4} fontSize="11.5" fontWeight="700" fill="#b45309">
            E<tspan dy="2" fontSize="8.5">F</tspan>
          </text>
          {Array.from({ length: nCount }).map((_, i) => (
            <circle key={`e-${i}`} cx={280 + i * 21} cy="38" r="5.5" fill="#1d4ed8" />
          ))}
          {Array.from({ length: pCount }).map((_, i) => (
            <circle
              key={`h-${i}`}
              cx={280 + i * 21}
              cy="168"
              r="5.5"
              fill="#ffffff"
              stroke="#dc2626"
              strokeWidth="2.2"
            />
          ))}
        </svg>
      </div>
      <div className="widget-insight">
        {mode === 'intrinsic' &&
          '本徵半導體：電子數 n 等於電洞數 p，E_F 落在能隙正中央附近（若 m_e* = m_h* 則完全居中）。溫度升高，熱激發電子-電洞對變多。'}
        {mode === 'n' &&
          'n-type 摻雜：施體電子大幅增加（n ≫ p），依質量作用定律 n·p = n_i²（定溫常數），少數載子電洞反而變少！E_F 向上靠近導帶底 E_c；高溫時本徵激發主導，E_F 會被拉回中間。'}
        {mode === 'p' &&
          'p-type 摻雜：受體從價帶接收電子產生大量電洞（p ≫ n），依 n·p = n_i² 少數載子電子反而變少！E_F 向下靠近價帶頂 E_v；高溫時同樣會往能隙中央移動。'}
      </div>
    </div>
  );
}

export const VALID_WIDGETS = [
  'fermi-dirac',
  'dos-dimensions',
  'band-gap',
  'semiconductor-doping',
];

export default function InteractiveWidget({ widget }) {
  if (widget === 'fermi-dirac') return <FermiDiracWidget />;
  if (widget === 'dos-dimensions') return <DosDimensionsWidget />;
  if (widget === 'band-gap') return <BandGapWidget />;
  if (widget === 'semiconductor-doping') return <SemiconductorDopingWidget />;
  return null;
}
