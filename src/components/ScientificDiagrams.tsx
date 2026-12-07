import React, { useState } from 'react';
import type { ChapterMaterial } from '../types';

export const ScientificDiagram: React.FC<{ type?: ChapterMaterial['diagramType'] }> = ({ type }) => {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(6);
  const [orbitN, setOrbitN] = useState(2);
  const [initialVel, setInitialVel] = useState(20);

  if (type === 'circuit') {
    const current = (voltage / resistance).toFixed(2);
    const power = ((voltage * voltage) / resistance).toFixed(1);
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Interactive Ohm&apos;s Law Circuit</h4>
            <p className="text-xs text-slate-500">Adjust EMF and resistance to observe live current &amp; power.</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-slate-800">
            <span>I = {current} A</span>
            <span aria-hidden="true">·</span>
            <span>P = {power} W</span>
          </div>
        </div>
        <svg viewBox="0 0 420 150" className="w-full max-w-lg mx-auto h-36" role="img" aria-label="Electric circuit diagram">
          <rect x="60" y="30" width="300" height="90" rx="4" fill="none" stroke="#0F172A" strokeWidth="2.5" />
          {/* Battery */}
          <rect x="44" y="58" width="32" height="34" fill="#F8FAFC" />
          <line x1="42" y1="68" x2="78" y2="68" stroke="#059669" strokeWidth="4" />
          <line x1="52" y1="82" x2="68" y2="82" stroke="#0F172A" strokeWidth="3" />
          <text x="16" y="79" fontSize="12" fontFamily="IBM Plex Mono" fill="#0F172A">{voltage}V</text>
          {/* Resistor zigzag */}
          <rect x="160" y="18" width="100" height="24" fill="#F8FAFC" />
          <polyline
            points="160,30 170,20 182,40 194,20 206,40 218,20 230,40 242,20 252,30 260,30"
            fill="none"
            stroke="#0F172A"
            strokeWidth="2.5"
          />
          <text x="194" y="13" fontSize="11" fontFamily="IBM Plex Mono" fill="#0F172A">R = {resistance}Ω</text>
          {/* Ammeter */}
          <circle cx="360" cy="75" r="18" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
          <text x="360" y="79" textAnchor="middle" fontSize="12" fontWeight="600" fill="#059669">A</text>
          {/* Flow direction arrow */}
          <path d="M195 120 l14 -6 v12 z" fill="#059669" />
          <text x="202" y="142" textAnchor="middle" fontSize="11" fontFamily="IBM Plex Mono" fill="#475569">
            I = {current} A (Conventional)
          </text>
        </svg>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block text-xs text-slate-700">
            <span className="flex justify-between font-medium mb-1">
              <span>Voltage (V)</span>
              <span className="font-mono tabular-nums">{voltage} V</span>
            </span>
            <input
              type="range" min={2} max={24} step={1} value={voltage}
              onChange={(e) => setVoltage(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </label>
          <label className="block text-xs text-slate-700">
            <span className="flex justify-between font-medium mb-1">
              <span>Resistance (R)</span>
              <span className="font-mono tabular-nums">{resistance} Ω</span>
            </span>
            <input
              type="range" min={1} max={20} step={1} value={resistance}
              onChange={(e) => setResistance(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </label>
        </div>
      </div>
    );
  }

  if (type === 'bohr') {
    const radius = (0.529 * orbitN * orbitN).toFixed(2);
    const energy = (-13.6 / (orbitN * orbitN)).toFixed(2);
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Hydrogen Bohr Orbit Explorer (Z = 1)</h4>
            <p className="text-xs text-slate-500">Select principal quantum number n to inspect radius and energy.</p>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-800">
            <span>r = {radius} Å</span>
            <span aria-hidden="true">·</span>
            <span>E = {energy} eV</span>
          </div>
        </div>
        <svg viewBox="0 0 260 190" className="w-full max-w-xs mx-auto h-44" role="img" aria-label="Bohr atom diagram">
          {[1, 2, 3, 4].map((n) => (
            <circle
              key={n}
              cx="130" cy="95" r={n * 21}
              fill="none"
              stroke={n === orbitN ? '#059669' : '#CBD5E1'}
              strokeWidth={n === orbitN ? 2.5 : 1.25}
              strokeDasharray={n === orbitN ? undefined : '4 3'}
            />
          ))}
          <circle cx="130" cy="95" r="9" fill="#0F172A" />
          <text x="130" y="99" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">+1</text>
          <circle cx={130 + orbitN * 21} cy="95" r="6" fill="#059669" />
          <text x={130 + orbitN * 21} y="83" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono" fill="#047857">e⁻</text>
        </svg>
        <div className="mt-3 flex items-center justify-center gap-2">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setOrbitN(n)}
              className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                orbitN === n ? 'bg-[#0F172A] text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              n = {n}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'kinematics') {
    const maxH = ((initialVel * initialVel) / 20).toFixed(1);
    const totalT = ((2 * initialVel) / 10).toFixed(1);
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Vertical Free Fall Visualizer (g = 10 m/s²)</h4>
            <p className="text-xs text-slate-500">Change initial upward velocity u to compute peak height and flight time.</p>
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-800">
            H_max = {maxH} m · T = {totalT} s
          </div>
        </div>
        <svg viewBox="0 0 360 140" className="w-full max-w-md mx-auto h-32" role="img" aria-label="Velocity time graph">
          <line x1="40" y1="20" x2="40" y2="120" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="40" y1="70" x2="330" y2="70" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="40" y1={70 - initialVel * 1.1} x2={40 + Number(totalT) * 28} y2={70 + initialVel * 1.1} stroke="#059669" strokeWidth="2.5" />
          <circle cx={40 + (Number(totalT) * 28) / 2} cy="70" r="4" fill="#0F172A" />
          <text x="12" y="25" fontSize="10" fill="#475569">+v</text>
          <text x="12" y="118" fontSize="10" fill="#475569">−v</text>
          <text x="315" y="64" fontSize="10" fill="#475569">t (s)</text>
          <text x={40 + (Number(totalT) * 28) / 2} y="60" textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono" fill="#0F172A">
            Peak ({(Number(totalT) / 2).toFixed(1)}s)
          </text>
        </svg>
        <label className="block text-xs text-slate-700 mt-2">
          <span className="flex justify-between font-medium mb-1">
            <span>Initial Upward Velocity (u)</span>
            <span className="font-mono tabular-nums">{initialVel} m/s</span>
          </span>
          <input
            type="range" min={10} max={40} step={5} value={initialVel}
            onChange={(e) => setInitialVel(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </label>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
      <h4 className="text-sm font-semibold text-slate-900 mb-3">
        {type === 'cell'
          ? 'Eukaryotic Cell Organelle Overview'
          : type === 'organic'
          ? 'Polar Carbonyl Group Reactivity'
          : 'Central Dogma of Molecular Biology'}
      </h4>
      {type === 'cell' ? (
        <svg viewBox="0 0 420 150" className="w-full max-w-lg mx-auto h-36" role="img" aria-label="Eukaryotic cell diagram">
          <ellipse cx="210" cy="75" rx="160" ry="62" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="165" cy="75" r="28" fill="#E2E8F0" stroke="#1E3A5F" strokeWidth="2" />
          <circle cx="165" cy="75" r="10" fill="#0F172A" />
          <text x="165" y="116" textAnchor="middle" fontSize="10" fill="#0F172A">Nucleus (2m)</text>
          <ellipse cx="275" cy="56" rx="28" ry="13" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" />
          <text x="275" y="60" textAnchor="middle" fontSize="9" fill="#047857">Mitochondria</text>
          <path d="M245 96 q20 -10 40 0 q20 10 40 0" fill="none" stroke="#1E3A5F" strokeWidth="3" />
          <text x="285" y="115" textAnchor="middle" fontSize="9" fill="#0F172A">Golgi (1m)</text>
          <circle cx="102" cy="64" r="3" fill="#059669" />
          <circle cx="112" cy="78" r="3" fill="#059669" />
          <text x="105" y="96" textAnchor="middle" fontSize="9" fill="#047857">80S (0m)</text>
        </svg>
      ) : type === 'organic' ? (
        <svg viewBox="0 0 380 120" className="w-full max-w-md mx-auto h-28" role="img" aria-label="Carbonyl polarity diagram">
          <text x="115" y="66" fontSize="22" fontWeight="700" fontFamily="IBM Plex Mono" fill="#0F172A">C</text>
          <line x1="142" y1="53" x2="210" y2="53" stroke="#0F172A" strokeWidth="3" />
          <line x1="142" y1="63" x2="210" y2="63" stroke="#0F172A" strokeWidth="3" />
          <text x="220" y="66" fontSize="22" fontWeight="700" fontFamily="IBM Plex Mono" fill="#059669">O</text>
          <text x="115" y="34" fontSize="12" fontFamily="IBM Plex Mono" fill="#DC2626">δ+</text>
          <text x="222" y="34" fontSize="12" fontFamily="IBM Plex Mono" fill="#059669">δ−</text>
          <text x="72" y="102" fontSize="11" fill="#475569">Electrophilic site (Nu⁻ attack)</text>
        </svg>
      ) : (
        <svg viewBox="0 0 420 100" className="w-full max-w-lg mx-auto h-24" role="img" aria-label="Central dogma diagram">
          <rect x="20" y="28" width="90" height="44" rx="8" fill="#0F172A" />
          <text x="65" y="55" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">DNA</text>
          <line x1="115" y1="50" x2="160" y2="50" stroke="#059669" strokeWidth="2.5" />
          <text x="137" y="40" textAnchor="middle" fontSize="9" fill="#475569">Transcription</text>
          <rect x="165" y="28" width="90" height="44" rx="8" fill="#1E3A5F" />
          <text x="210" y="55" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">mRNA</text>
          <line x1="260" y1="50" x2="305" y2="50" stroke="#059669" strokeWidth="2.5" />
          <text x="282" y="40" textAnchor="middle" fontSize="9" fill="#475569">Translation</text>
          <rect x="310" y="28" width="90" height="44" rx="8" fill="#059669" />
          <text x="355" y="55" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Protein</text>
        </svg>
      )}
    </div>
  );
};
