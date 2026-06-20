import { useState } from 'react';
import { Palette, Home, ChevronRight, Sparkles } from 'lucide-react';

const PAINT_PRESETS = {
  luxuryWhite: {
    name: 'Blanc Pur & Contrastes Sombres',
    tagline: 'Prestige & Modernité',
    description: 'Le choix le plus prestigieux. Fait ressortir les volumes, crée des lignes d\'ombre spectaculaires au niveau de l\'entrée en double hauteur.',
    wallColor: '#f8f6f3',
    trimColor: '#e8e4de',
    accentColor: '#d4cfc6',
    badgeColor: 'bg-amber-100 text-amber-800',
  },
  warmBeige: {
    name: 'Beige Crème Chaleureux',
    tagline: 'Chaleur & Élégance',
    description: 'Une nuance douce qui apporte de la chaleur tout en restant très chic. Parfait pour un style méditerranéen contemporain.',
    wallColor: '#efe4cc',
    trimColor: '#e2d5b8',
    accentColor: '#d5c8a5',
    badgeColor: 'bg-orange-100 text-orange-800',
  },
  modernGray: {
    name: 'Gris Perle Contemporain',
    tagline: 'Urbain & Épuré',
    description: 'Un style urbain qui se marie parfaitement avec les ferronneries noires et le toit ardoise. Look magazine d\'architecture.',
    wallColor: '#dcdee0',
    trimColor: '#cdd0d4',
    accentColor: '#bec2c8',
    badgeColor: 'bg-slate-200 text-slate-700',
  },
  terracotta: {
    name: 'Terracotta Doux',
    tagline: 'Naturel & Authentique',
    description: 'Inspiré des terres africaines, ce ton chaud s\'harmonise avec le sol latéritique environnant. Ancrage et noblesse.',
    wallColor: '#e8c9a8',
    trimColor: '#dbb994',
    accentColor: '#cda880',
    badgeColor: 'bg-amber-200 text-amber-900',
  },
};

function PaintOverlay({ wallColor, trimColor, accentColor, opacity }) {
  return (
    <svg
      viewBox="0 0 750 1000"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="softEdge">
          <feGaussianBlur stdDeviation="0.8" />
        </filter>
      </defs>

      <g fill={wallColor} filter="url(#softEdge)">
        {/* LEFT WING - upper floor wall above windows */}
        <polygon points="30,210 195,215 195,255 30,250" />
        {/* LEFT WING - upper wall between window rows and pilaster */}
        <polygon points="30,255 60,255 60,365 30,365" />
        <polygon points="130,255 195,255 195,365 130,365" />
        {/* LEFT WING - band between floors */}
        <polygon points="30,365 195,365 195,405 30,405" />
        {/* LEFT WING - ground floor wall above windows */}
        <polygon points="30,405 195,405 195,445 30,445" />
        {/* LEFT WING - ground floor wall strips around windows */}
        <polygon points="30,445 60,445 60,590 30,590" />
        <polygon points="130,445 195,445 195,590 130,590" />
        {/* LEFT WING - below ground floor windows */}
        <polygon points="30,590 195,590 195,670 30,670" />

        {/* LEFT PILASTER */}
        <polygon points="195,210 220,210 220,670 195,670" />

        {/* CENTER-LEFT section - upper */}
        <polygon points="220,205 310,195 310,255 220,255" />
        {/* CENTER-LEFT - walls flanking upper center window */}
        <polygon points="220,255 248,255 248,365 220,365" />
        <polygon points="280,255 310,255 310,365 280,365" />
        {/* CENTER-LEFT - between floors */}
        <polygon points="220,365 310,365 310,405 220,405" />
        {/* CENTER-LEFT - entrance area walls */}
        <polygon points="220,405 248,405 248,540 220,540" />
        <polygon points="280,405 310,405 310,540 280,540" />
        {/* CENTER-LEFT - below entrance */}
        <polygon points="220,540 310,540 310,670 220,670" />

        {/* CENTER PILASTER */}
        <polygon points="310,195 335,195 335,670 310,670" />

        {/* CENTER-RIGHT section - upper */}
        <polygon points="335,195 440,200 440,255 335,250" />
        {/* CENTER-RIGHT - walls flanking upper windows */}
        <polygon points="335,255 365,255 365,365 335,365" />
        <polygon points="410,255 440,255 440,365 410,365" />
        {/* CENTER-RIGHT - between floors */}
        <polygon points="335,365 440,365 440,405 335,405" />
        {/* CENTER-RIGHT - ground floor wall strips */}
        <polygon points="335,405 365,405 365,590 335,590" />
        <polygon points="410,405 440,405 440,590 410,590" />
        {/* CENTER-RIGHT - below windows */}
        <polygon points="335,590 440,590 440,670 335,670" />

        {/* RIGHT PILASTER */}
        <polygon points="440,200 465,200 465,670 440,670" />

        {/* RIGHT WING - upper floor */}
        <polygon points="465,200 610,215 610,255 465,255" />
        <polygon points="465,255 500,255 500,365 465,365" />
        <polygon points="570,255 610,255 610,365 570,365" />
        {/* RIGHT WING - between floors */}
        <polygon points="465,365 610,365 610,405 465,405" />
        {/* RIGHT WING - ground floor */}
        <polygon points="465,405 610,405 610,445 465,445" />
        <polygon points="465,445 500,445 500,590 465,590" />
        <polygon points="570,445 610,445 610,590 570,590" />
        {/* RIGHT WING - below windows */}
        <polygon points="465,590 610,590 610,670 465,670" />

        {/* FAR RIGHT - visible side wall */}
        <polygon points="615,220 690,250 690,670 615,670" />
      </g>

      <g fill={trimColor} filter="url(#softEdge)">
        {/* Horizontal cornice under roof */}
        <polygon points="25,200 615,195 615,212 25,212" />
        {/* Floor division band */}
        <polygon points="25,362 615,362 615,372 25,372" />
        {/* Pilaster vertical accents */}
        <rect x="195" y="210" width="5" height="460" />
        <rect x="310" y="195" width="5" height="475" />
        <rect x="440" y="200" width="5" height="470" />
        {/* Window sills - upper */}
        <rect x="60" y="360" width="70" height="6" rx="1" />
        <rect x="248" y="360" width="32" height="6" rx="1" />
        <rect x="365" y="360" width="45" height="6" rx="1" />
        <rect x="500" y="360" width="70" height="6" rx="1" />
        {/* Window sills - lower */}
        <rect x="60" y="586" width="70" height="6" rx="1" />
        <rect x="365" y="586" width="45" height="6" rx="1" />
        <rect x="500" y="586" width="70" height="6" rx="1" />
      </g>

      <g fill={accentColor} filter="url(#softEdge)">
        {/* Foundation line */}
        <polygon points="25,665 690,665 690,678 25,678" />
        {/* Pilaster base caps */}
        <rect x="192" y="660" width="30" height="10" rx="2" />
        <rect x="307" y="660" width="30" height="10" rx="2" />
        <rect x="437" y="660" width="30" height="10" rx="2" />
      </g>
    </svg>
  );
}

export default function App() {
  const [selectedPreset, setSelectedPreset] = useState('luxuryWhite');
  const [overlayOpacity, setOverlayOpacity] = useState(0.65);
  const [showOriginal, setShowOriginal] = useState(false);

  const current = PAINT_PRESETS[selectedPreset];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 font-sans">

      <header className="border-b border-white/5 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">Facade Studio</h1>
              <p className="text-[11px] text-slate-500 tracking-wide uppercase">Visualisation Architecturale</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
            <Home className="w-3.5 h-3.5" />
            <span>Projet Residentiel</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

          <aside className="xl:col-span-4 space-y-5">

            <div className="bg-slate-800/40 rounded-2xl border border-white/5 p-5 backdrop-blur-sm">
              <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Palettes Recommandees
              </h2>

              <div className="space-y-2.5">
                {Object.entries(PAINT_PRESETS).map(([key, preset]) => {
                  const isActive = selectedPreset === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedPreset(key)}
                      className={`w-full p-3.5 rounded-xl border text-left transition-all duration-300 group cursor-pointer ${
                        isActive
                          ? 'border-emerald-500/60 bg-emerald-950/40 ring-1 ring-emerald-500/20'
                          : 'border-white/5 bg-slate-800/30 hover:bg-slate-800/50 hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div
                            className="w-10 h-10 rounded-lg border border-white/10 shadow-inner"
                            style={{ backgroundColor: preset.wallColor }}
                          />
                          <div
                            className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-sm border border-white/10"
                            style={{ backgroundColor: preset.trimColor }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className={`text-sm font-medium block ${isActive ? 'text-white' : 'text-slate-300'}`}>
                            {preset.name}
                          </span>
                          <span className="text-[11px] text-slate-500">{preset.tagline}</span>
                        </div>
                        <ChevronRight className={`w-4 h-4 transition-all ${
                          isActive ? 'text-emerald-400 translate-x-0' : 'text-slate-600 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                        }`} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-800/40 rounded-2xl border border-white/5 p-5 backdrop-blur-sm">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">
                Intensite de la couleur
              </label>
              <input
                type="range"
                min="0.3"
                max="1"
                step="0.01"
                value={overlayOpacity}
                onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-600 mt-1.5">
                <span>Subtil</span>
                <span>{Math.round(overlayOpacity * 100)}%</span>
                <span>Intense</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800/40 to-slate-800/20 rounded-2xl border border-white/5 p-5 backdrop-blur-sm">
              <div className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${current.badgeColor}`}>
                Selection
              </div>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                {current.description}
              </p>
              <div className="mt-4 flex gap-2">
                {[
                  { color: current.wallColor, label: 'Mur' },
                  { color: current.trimColor, label: 'Moulures' },
                  { color: current.accentColor, label: 'Accents' },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-1.5 text-[10px] text-slate-500 bg-slate-800/60 rounded-md px-2 py-1">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
                    {s.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-emerald-950/20 border border-emerald-500/10 p-4 text-xs text-slate-400 leading-relaxed">
              <p className="font-semibold text-emerald-400 mb-1 text-[11px] uppercase tracking-wider">Conseil Architecte</p>
              <p>
                Pour cette structure a pilastres et double hauteur, le <strong className="text-slate-300">Blanc Pur</strong> maximise
                le jeu d'ombres et valorise les reliefs. Associez-le a des menuiseries anthracite pour un rendu contemporain haut de gamme.
              </p>
            </div>
          </aside>

          <section className="xl:col-span-8">
            <div className="bg-slate-800/20 rounded-2xl border border-white/5 p-3 sm:p-5 backdrop-blur-sm">

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="text-[11px] text-slate-600 ml-2">facade_preview.render</span>
                </div>
                <button
                  onMouseDown={() => setShowOriginal(true)}
                  onMouseUp={() => setShowOriginal(false)}
                  onMouseLeave={() => setShowOriginal(false)}
                  onTouchStart={() => setShowOriginal(true)}
                  onTouchEnd={() => setShowOriginal(false)}
                  className="text-[11px] text-slate-500 hover:text-slate-300 bg-slate-800/60 hover:bg-slate-700/60 px-3 py-1.5 rounded-lg border border-white/5 transition-all cursor-pointer select-none"
                >
                  {showOriginal ? 'Original' : 'Maintenir pour voir l\'original'}
                </button>
              </div>

              <div className="relative w-full rounded-xl overflow-hidden shadow-2xl shadow-black/40 bg-slate-950">
                <div className="relative w-full" style={{ paddingBottom: '133.33%' }}>

                  <img
                    src="/house.jpg"
                    alt="Maison en construction - Facade principale"
                    className="absolute inset-0 w-full h-full object-cover"
                    draggable={false}
                  />

                  <div
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{ opacity: showOriginal ? 0 : 1 }}
                  >
                    <PaintOverlay
                      wallColor={current.wallColor}
                      trimColor={current.trimColor}
                      accentColor={current.accentColor}
                      opacity={overlayOpacity}
                    />
                  </div>

                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 pt-16">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-white/90 text-sm font-medium">{current.name}</p>
                        <p className="text-white/50 text-[11px]">{current.tagline}</p>
                      </div>
                      <div className="flex gap-1.5">
                        {[current.wallColor, current.trimColor, current.accentColor].map((c, i) => (
                          <div
                            key={i}
                            className="w-6 h-6 rounded-md border border-white/20 shadow-lg"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] text-slate-600">
                <span>Rendu indicatif — les couleurs reelles peuvent varier selon l'eclairage et le support</span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
