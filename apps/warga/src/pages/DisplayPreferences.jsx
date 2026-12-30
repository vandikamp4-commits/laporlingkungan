import { useState } from 'react';
import { readDisplayPreferences, saveDisplayPreferences } from '@shared/lib/displayPreferences.js';

export default function DisplayPreferences() {
  const [preferences, setPreferences] = useState(readDisplayPreferences);
  const [saved, setSaved] = useState(false);

  function update(next) {
    setPreferences(next);
    setSaved(saveDisplayPreferences(next));
  }

  return (
    <div className="container page">
      <div className="page-head">
        <h1>Pengaturan tampilan</h1>
        <p>Atur kenyamanan membaca di perangkat ini.</p>
      </div>
      <section className="panel display-preferences">
        <h2>Ukuran teks</h2>
        <fieldset>
          <legend>Pilih ukuran teks</legend>
          {[['normal', 'Normal'], ['besar', 'Besar'], ['sangat-besar', 'Sangat besar']].map(([value, label]) => (
            <label key={value}>
              <input type="radio" name="text-size" value={value} checked={preferences.size === value}
                onChange={() => update({ ...preferences, size: value })} /> {label}
            </label>
          ))}
        </fieldset>
        <label>
          <input type="checkbox" checked={preferences.reduceMotion}
            onChange={(event) => update({ ...preferences, reduceMotion: event.target.checked })} />
          Kurangi animasi
        </label>
        <p role="status">{saved ? 'Preferensi tersimpan di perangkat ini.' : 'Preferensi disimpan di browser ini.'}</p>
      </section>
    </div>
  );
}
