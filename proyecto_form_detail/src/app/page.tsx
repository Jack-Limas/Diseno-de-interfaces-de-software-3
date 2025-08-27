'use client';

import { useState } from 'react';

export default function Page() {
  // ⬇️ pon aquí tus imágenes
  const autoImg =
    'https://your-cdn.com/auto.png';
  const lightImg =
    'https://your-cdn.com/light.png';
  const darkImg =
    'c:\Users\Jack Limas\Pictures\Screenshots\Captura de pantalla 2025-08-27 084958.png';

  const [theme, setTheme] = useState<'auto' | 'light' | 'dark'>('light');
  const [accent, setAccent] = useState<'red'|'yellow'|'green'|'blue'|'purple'>('purple');

  // switches como en la imagen: 2 ON, 1 OFF
  const [reduceMotion, setReduceMotion] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hqPhoto, setHqPhoto] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-lg p-6 grid gap-6">
        {/* Header */}
        <header className="grid gap-1">
          <h2 className="text-2xl font-semibold text-black">Appearance</h2>
          <p className="text-sm text-black">
            Set or customize your preferences for the system
          </p>
        </header>

        {/* Language */}
        <section className="grid gap-2">
          <label className="text-sm font-medium text-black">Language</label>
          <div className="relative w-full">
            <select
              className="appearance-none w-full border rounded-xl px-3 py-2 pr-10 text-sm text-black bg-white"
              defaultValue="English"
            >
              <option>English</option>
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black">
              ▾
            </span>
          </div>
        </section>

        {/* Interface theme */}
        <section className="grid gap-3">
          <label className="text-sm font-medium text-black">Interface theme</label>

          <div className="grid grid-cols-3 gap-3">
            {/* Card helper */}
            {[
              { key: 'auto', label: 'Auto', img: autoImg },
              { key: 'light', label: 'Light', img: lightImg },
              { key: 'dark', label: 'Dark', img: darkImg },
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
                  <img
                    src={item.img}
                    alt={item.label}
                    className="w-24 h-16 object-cover rounded-lg"
                  />
                  <span
                    className={[
                      'text-xs',
                      selected ? 'text-purple-600 font-medium' : 'text-black',
                    ].join(' ')}
                  >
                    {item.label}
                  </span>

                  {/* dot de selección abajo a la izquierda (como en la imagen) */}
                  {selected && (
                    <span className="absolute -bottom-1 left-2 w-3 h-3 rounded-full bg-purple-500"></span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Accent color */}
        <section className="grid gap-3">
          <div className="grid gap-1">
            <label className="text-sm font-medium text-black">Accent color</label>
            <p className="text-xs text-black">Pick your platform&apos;s main color</p>
          </div>

          <div className="flex items-center gap-3">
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
        </section>

        {/* Toggles */}
        <section className="grid gap-4">
          <ToggleRow
            label="Reduce motion"
            icon="🌟"
            on={reduceMotion}
            setOn={setReduceMotion}
          />
          <ToggleRow
            label="Auto play"
            icon="▶️"
            on={autoPlay}
            setOn={setAutoPlay}
          />
          <ToggleRow
            label="High quality photo"
            icon="🖼️"
            on={hqPhoto}
            setOn={setHqPhoto}
          />
        </section>

        {/* Footer buttons */}
        <footer className="flex justify-between items-center">
          <button className="text-sm text-black">Reset to default</button>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-xl text-sm bg-gray-100 text-black">
              Cancel
            </button>
            <button className="px-4 py-2 rounded-xl text-sm bg-purple-600 text-white">
              Save Preferences
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* --- Components --- */

function ToggleRow({
  label,
  icon,
  on,
  setOn,
}: {
  label: string;
  icon: string;
  on: boolean;
  setOn: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-base">{icon}</span>
        <span className="text-sm text-black">{label}</span>
      </div>

      {/* ON => knob a la DERECHA (como en iOS). OFF => a la IZQUIERDA */}
      <button
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={[
          'w-11 h-6 rounded-full flex items-center px-1 transition-colors',
          on ? 'bg-purple-600 justify-end' : 'bg-gray-300 justify-start',
        ].join(' ')}
      >
        <span className="w-4 h-4 bg-white rounded-full shadow transition-transform" />
      </button>
    </div>
  );
}
