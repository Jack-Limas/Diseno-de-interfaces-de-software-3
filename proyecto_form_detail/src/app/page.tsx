'use client';

import { useState } from 'react';

export default function Page() {
  // --- Rutas a las imágenes locales (pon tus capturas en public/images) ---
  const srcAuto = 'auto.png';
  const srcLight = '/lingh.png';
  const srcDark = '/dark.png';

  const srcRueda = '/rueda.jpg';
  const srcPlay = '/play.png';
  const srcimagen = '/imagen.jpeg';

  // Estado
  const [theme, setTheme] = useState<'auto' | 'light' | 'dark'>('light');
  const [accent, setAccent] = useState<'red' | 'yellow' | 'green' | 'blue' | 'purple'>('purple');

  const [reduceMotion, setReduceMotion] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hqPhoto, setHqPhoto] = useState(false);

  const accentMap: Record<string, string> = {
    red: '#F87171',
    yellow: '#FBBF24',
    green: '#34D399',
    blue: '#60A5FA',
    purple: '#8B5CF6',
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-lg p-6 grid gap-6">
        {/* Header */}
        <header className="grid gap-1">
          <h2 className="text-2xl font-semibold text-black">Appearance</h2>
          <p className="text-sm text-black">Set or customize your preferences for the system</p>
        </header>

        {/* --- Language row (label a la izquierda, selector a la derecha) --- */}
        <section>
          <div className="grid grid-cols-2 items-center gap-4">
            <div>
              <label className="text-sm font-medium text-black">Language</label>
              <p className="text-xs text-black">Select the language of the platform</p>
            </div>

            <div className="flex justify-end">
              <div className="relative w-48">
                <select
                  className="appearance-none w-full border rounded-xl px-3 py-2 pr-10 text-sm text-black bg-white"
                  defaultValue="English"
                >
                  <option>English</option>
                  <option>Spanish</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black">▾</span>
              </div>
            </div>
          </div>
        </section>

        <div className="border-t border-gray-200" />

        {/* --- Interface theme --- */}
          <label className="text-sm font-medium text-black">Interface theme</label>
          <p className="text-xs text-black">Customize your application appearance</p>

          <div className="grid grid-cols-3 gap-3 mt-3">
            {[
              { key: 'auto', label: 'Auto', img: srcAuto },
              { key: 'light', label: 'Light', img: srcLight },
              { key: 'dark', label: 'Dark', img: srcDark },
            ].map((item) => {
              const selected = theme === (item.key as typeof theme);
              return (
                <button
                  key={item.key}
                  onClick={() => setTheme(item.key as typeof theme)}
                  className={[
                    'relative border rounded-2xl p-2 grid gap-2 justify-items-center',
                    selected ? 'border-purple-500 border-2' : 'border-gray-200',
                  ].join(' ')}
                >
                  {/* Theme image (local) */}
                  <img
                    src={item.img}
                    alt={item.label}
                    className="w-24 h-16 object-cover rounded-lg"
                  />
                  <span className={selected ? 'text-xs text-purple-600 font-medium' : 'text-xs text-black'}>
                    {item.label}
                  </span>

                  {selected && (
                    <span className="absolute -bottom-1 left-2 w-3 h-3 rounded-full bg-purple-500" />
                  )}
                </button>
              );
            })}
          </div>

          

        <div className="border-t border-gray-200" />

        {/* --- Accent color (label izq, colores a la derecha) --- */}
        <section>
          <div className="grid grid-cols-2 items-center">
            <div>
              <label className="text-sm font-medium text-black">Accent color</label>
              <p className="text-xs text-black">Pick your platform's main color</p>
            </div>

            <div className="flex justify-end items-center gap-3">
              {[
                { k: 'red', cls: 'bg-red-400' },
                { k: 'yellow', cls: 'bg-yellow-400' },
                { k: 'green', cls: 'bg-green-400' },
                { k: 'blue', cls: 'bg-blue-400' },
                { k: 'purple', cls: 'bg-purple-500' },
              ].map(({ k, cls }) => {
                const isSel = accent === (k as typeof accent);
                return (
                  <button
                    key={k}
                    onClick={() => setAccent(k as typeof accent)}
                    className={[
                      'w-6 h-6 rounded-full',
                      cls,
                      isSel ? 'ring-2 ring-offset-2 ring-purple-500' : '',
                    ].join(' ')}
                    aria-label={`${k} accent`}
                  />
                );
              })}
            </div>
          </div>
        </section>

        <div className="border-t border-gray-200" />

        {/* --- Toggles (con iconos / emojis) --- */}
        <section className="grid gap-4">
          <ToggleRow label="Reduce motion" icon="🌟" iconSrc={srcRueda} on={reduceMotion} setOn={setReduceMotion} />
          <ToggleRow label="Auto play" icon="▶️" iconSrc={srcPlay} on={autoPlay} setOn={setAutoPlay} />
          <ToggleRow label="High quality photo" icon="🖼️" iconSrc={srcimagen} on={hqPhoto} setOn={setHqPhoto} />
        </section>

        <div className="border-t border-gray-200" />

        {/* Footer buttons */}
        <footer className="flex justify-between items-center">
          <button className="text-sm text-black">Reset to default</button>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-xl text-sm bg-gray-100 text-black">Cancel</button>
            <button
              className="px-4 py-2 rounded-xl text-sm text-white"
              style={{ backgroundColor: accentMap[accent] }}
            >
              Save Preferences
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* --- ToggleRow component --- */
function ToggleRow({
  label,
  icon,
  iconSrc,
  on,
  setOn,
}: {
  label: string;
  icon: string;
  iconSrc?: string;
  on: boolean;
  setOn: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        {iconSrc ? (
          <img src={iconSrc} alt={label} className="w-5 h-5" />
        ) : (
          <span className="text-xl">{icon}</span>
        )}
        <span className="text-sm text-black">{label}</span>
      </div>

      <button
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={[
          'w-11 h-6 rounded-full flex items-center px-1 transition-colors',
          on ? 'bg-purple-600 justify-end' : 'bg-gray-300 justify-start',
        ].join(' ')}
      >
        <span className="w-4 h-4 bg-white rounded-full shadow" />
      </button>
    </div>
  );
}
