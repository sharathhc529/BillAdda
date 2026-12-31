// Reads phrases such as "2 masala dosa and 3 coffee", "make it 4", "one more dosa" or
// "remove coffee", in any supported language, and returns the updated list.
// `last` is the id of the item a bare number or "it" refers to, and `base` is how many of it
// there were before it was last mentioned. Saying an item again adds to it: "dosa" adds one,
// "2 dosa" or "dosa 2" adds two, and "dosa" followed by "two" also adds two. "Make it 4" sets it.
export function readFood(items, text, { voice = false, last = null, base = 0, T = (s) => s, newId = () => crypto.randomUUID() } = {}) {
  const W = {
    a: 1,
    an: 1,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12,
    fifteen: 15,
    twenty: 20,
    ಒಂದು: 1,
    ಎರಡು: 2,
    ಮೂರು: 3,
    ನಾಲ್ಕು: 4,
    ಐದು: 5,
    ಆರು: 6,
    ಏಳು: 7,
    ಎಂಟು: 8,
    ಒಂಬತ್ತು: 9,
    ಹತ್ತು: 10,
    एक: 1,
    दो: 2,
    तीन: 3,
    चार: 4,
    पांच: 5,
    पाँच: 5,
    छह: 6,
    छः: 6,
    सात: 7,
    आठ: 8,
    नौ: 9,
    दस: 10,
    ஒன்று: 1,
    ஒரு: 1,
    இரண்டு: 2,
    ரெண்டு: 2,
    மூன்று: 3,
    மூணு: 3,
    நான்கு: 4,
    நாலு: 4,
    ஐந்து: 5,
    அஞ்சு: 5,
    ஆறு: 6,
    ஏழு: 7,
    எட்டு: 8,
    ஒன்பது: 9,
    பத்து: 10,
    ఒకటి: 1,
    ఒక: 1,
    రెండు: 2,
    మూడు: 3,
    నాలుగు: 4,
    ఐదు: 5,
    ఆరు: 6,
    ఏడు: 7,
    ఎనిమిది: 8,
    తొమ్మిది: 9,
    పది: 10,
  };
  const num = (w) => {
    if (w === undefined) return 0;
    if (/^\d{1,2}$/.test(w)) return parseInt(w, 10);
    return Object.prototype.hasOwnProperty.call(W, w.toLowerCase()) ? W[w.toLowerCase()] : 0;
  };
  const key = (x) => x.toLowerCase().replace(/s$/, '');
  const DROP = /^(.+?)\s+(?:ತೆಗೆ|ತೆಗೆಯಿರಿ|ತೆಗೆದುಹಾಕಿ|ಬೇಡ|हटाओ|हटाएँ|हटाएं|हटा दो|नहीं चाहिए|நீக்கு|வேண்டாம்|తీసేయ్|తీసేయి|తీసేయండి|తొలగించు|వద్దు)$/;
  const WANT = /\s+(?:ಸೇರಿಸಿ|ಸೇರಿಸು|ಬೇಕು|ಕೊಡಿ|जोड़ो|जोड़ें|चाहिए|சேர்|வேண்டும்|చేర్చు|చేర్చండి|కావాలి)$/;
  // Indian-script digits become 0-9, and "one more" in each language becomes "1 more".
  text = text
    .replace(/[\u0966-\u096F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF]/g, (c) => String(((c.charCodeAt(0) - 0x66) % 0x80) % 10))
    .replace(/(^|\s)(?:एक और|1 और|ಇನ್ನೊಂದು|ಇನ್ನು ಒಂದು|இன்னொரு|இன்னும் ஒரு|ఇంకో|ఇంకొక|మరో)(?=\s|$)/g, '$11 more');
  let list = items.map((i) => Object.assign({}, i));
  const said = [];
  const exact = (nm) => list.find((i) => key(i.name) === key(nm));
  const find = (nm) => {
    if (!nm || /^(it|that|this)$/i.test(nm)) return list.find((i) => i.id === last);
    const near = list.filter((i) => key(i.name).indexOf(key(nm)) >= 0);
    return exact(nm) || (near.length === 1 ? near[0] : undefined);
  };
  const set = (it, q, before = 0) => {
    base = before;
    it.qty = Math.min(99, q);
    last = it.id;
    if (it.qty <= 0) {
      list = list.filter((i) => i !== it);
      said.push(T('Removed {a}', { a: it.name }));
    } else said.push(it.qty + '× ' + it.name);
  };
  const missing = (nm) =>
    said.push(nm && !/^(it|that|this)$/i.test(nm) ? T("{a} isn't in the list", { a: nm }) : T('Say a food name first'));
  const lead =
    '(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|an?|add|remove|delete|make|set|change|ಒಂದು|ಎರಡು|ಮೂರು|ನಾಲ್ಕು|ಐದು|ಆರು|ಏಳು|ಎಂಟು|ಒಂಬತ್ತು|ಹತ್ತು|एक|दो|तीन|चार|पांच|पाँच|छह|छः|सात|आठ|नौ|दस|ஒன்று|ஒரு|இரண்டு|ரெண்டு|மூன்று|மூணு|நான்கு|நாலு|ஐந்து|அஞ்சு|ஆறு|ஏழு|எட்டு|ஒன்பது|பத்து|ఒకటి|ఒక|రెండు|మూడు|నాలుగు|ఐదు|ఆరు|ఏడు|ఎనిమిది|తొమ్మిది|పది)';
  const pairs = /\b(mac|fish|bread|salt|sweet) and (cheese|chips|butter|pepper|sour)\b/gi;
  const parts = text
    .replace(pairs, '$1 &~ $2')
    .split(
      voice
        ? /\s*,\s*|\s+(?:and|then|plus|ಮತ್ತು|और|மற்றும்|మరియు)\s+/i
        : new RegExp('\\s*,\\s*|\\s+(?:and then|and|then|plus|ಮತ್ತು|और|மற்றும்|మరియు)\\s+(?=' + lead + '(?:\\s|$))', 'i'),
    );
  parts.forEach((raw) => {
    let t = raw
      .replace(/&~/g, 'and')
      .replace(/[.!?।]+$/, '')
      .replace(/^\s*(?:and|then|please)\s+/i, '')
      .replace(/\s+please$/i, '')
      .trim();
    if (!t) return;
    t = t.replace(DROP, 'remove $1').replace(WANT, '');
    let m = t.match(/^(?:make|set|change)\s+(.+?)(?:\s+to)?\s+(\S+)$/i);
    if (m && num(m[2])) {
      const it = find(m[1]);
      if (it) set(it, num(m[2]));
      else missing(m[1]);
      return;
    }
    m = t.match(/^(?:remove|delete)\s+(.+)$/i);
    if (m) {
      const w = m[1].split(/\s+/),
        q = w.length > 1 ? num(w[0]) : 0,
        nm = q ? w.slice(1).join(' ') : m[1],
        it = find(nm);
      if (it) set(it, q ? it.qty - q : 0);
      else missing(nm);
      return;
    }
    t = t.replace(/^(?:add|order|i want|i'd like|get me|get)\s+/i, '');
    m = t.match(/^(\S+)\s+(more|less)(?:\s+(.+))?$/i);
    if (m && num(m[1])) {
      const it = find(m[3]);
      if (it) set(it, it.qty + (m[2].toLowerCase() === 'more' ? 1 : -1) * num(m[1]));
      else missing(m[3]);
      return;
    }
    let w = t.split(/\s+/),
      q = 0;
    if (w.length === 1 && num(w[0])) {
      const it = find('');
      if (it) set(it, base + num(w[0]), base);
      else missing('');
      return;
    }
    if (voice && w.length > 1 && /^(to|too)$/i.test(w[0])) w[0] = '2';
    if (voice && w.length > 1 && /^for$/i.test(w[0])) w[0] = '4';
    if (w.length > 1 && num(w[0]) && !/^(7|seven) up$/i.test(t)) {
      q = num(w[0]);
      w = w.slice(1);
      if (w.length > 1 && /^(x|plates?|cups?)$/i.test(w[0])) w = w.slice(1);
      if (w.length > 1 && /^of$/i.test(w[0])) w = w.slice(1);
    }
    const end = num(w[w.length - 1]);
    if (!q && w.length > 1 && end && end <= 20) {
      q = end;
      w = w.slice(0, -1);
    }
    const nm = w.join(' '),
      hit = exact(nm);
    if (hit) {
      set(hit, hit.qty + (q || 1), hit.qty);
      return;
    }
    const it = { id: newId(), name: nm.charAt(0).toUpperCase() + nm.slice(1), qty: 0 };
    list.unshift(it); // newest on top
    set(it, q || 1);
  });
  return { items: list, last: last, base: base, note: said.join(', ') };
}
