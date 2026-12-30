const key = 'lapor-display-preferences';
const defaults = { size: 'normal', reduceMotion: false };

export function readDisplayPreferences() {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '{}');
    return {
      size: ['normal', 'besar', 'sangat-besar'].includes(value.size) ? value.size : 'normal',
      reduceMotion: value.reduceMotion === true,
    };
  } catch {
    return defaults;
  }
}

export function saveDisplayPreferences(value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event('lapor-display-preferences'));
    return true;
  } catch {
    return false;
  }
}
