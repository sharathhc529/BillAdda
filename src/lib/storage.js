import { LANGS } from './i18n.js';

const DATA = 'billadda-data';
const LANGUAGES = 'billadda-languages';

function read(key) {
  try {
    return JSON.parse(window.localStorage.getItem(key));
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadData() {
  const data = read(DATA);
  return {
    started: !!data?.started,
    groups: Array.isArray(data?.groups) ? data.groups : [],
    saved: Array.isArray(data?.saved) ? data.saved : [],
  };
}
export const saveData = (data) => write(DATA, data);

export function loadLangs() {
  const stored = read(LANGUAGES);
  if (!Array.isArray(stored?.installed)) return { def: 'en', sec: 'kn', installed: ['en', 'kn'] };
  const known = (code) => LANGS.some((l) => l[0] === code);
  const installed = [...new Set(['en', ...stored.installed.filter(known)])];
  const def = installed.includes(stored.def) ? stored.def : 'en';
  const sec = installed.includes(stored.sec) && stored.sec !== def ? stored.sec : '';
  return { def, sec, installed };
}
export const saveLangs = (langs) => write(LANGUAGES, langs);
