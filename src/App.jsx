import { Component } from 'react';
import { LABELS, LANGS, loadLanguage, translate } from './lib/i18n.js';
import { balances, formatRupees, total, transfers } from './lib/money.js';
import { readFood } from './lib/readFood.js';
import { openWhatsApp, saveSummaryImage } from './lib/share.js';
import { loadData, loadLangs, saveData, saveLangs } from './lib/storage.js';
import { dateParts, shortDate, today } from './lib/dates.js';
import AddExpense from './screens/AddExpense.jsx';
import CreateGroup from './screens/CreateGroup.jsx';
import FoodOrder from './screens/FoodOrder.jsx';
import Group from './screens/Group.jsx';
import Groups from './screens/Groups.jsx';
import Languages from './screens/Languages.jsx';
import Profile from './screens/Profile.jsx';
import SettleUp from './screens/SettleUp.jsx';
import Share from './screens/Share.jsx';
import Welcome from './screens/Welcome.jsx';

const SCREENS = {
  welcome: Welcome,
  groups: Groups,
  create: CreateGroup,
  group: Group,
  order: FoodOrder,
  add: AddExpense,
  settle: SettleUp,
  share: Share,
  settings: Profile,
  languages: Languages,
};
const newId = () => crypto.randomUUID();
const isRoot = (screen) => screen === 'groups' || screen === 'welcome';
const isInstalled = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

export default class App extends Component {
  constructor(props) {
    super(props);
    const langs = loadLangs();
    const data = loadData();
    this.canSave = true;
    this.state = {
      screen: data.started ? 'groups' : 'welcome',
      started: data.started,
      groups: data.groups,
      saved: data.saved,
      lang: langs.def,
      defLang: langs.def,
      secLang: langs.sec,
      installed: langs.installed,
      installing: '',
      langFrom: 'welcome',
      filter: 'all',
      gid: null,
      toast: '',
      shareView: 'table',
      canInstall: false,
      cName: '',
      cType: 'friends',
      cMembers: [],
      mName: '',
      mPhone: '',
      aAmount: '',
      aDesc: '',
      aPaidBy: 'u',
      aMode: 'all',
      aSel: {},
      editId: null,
      aItems: [],
      aItemName: '',
      gTab: 'expenses',
      oEditId: null,
      oName: '',
      oItems: [],
      oItemName: '',
      oLast: null,
      oBase: 0,
      voice: '', // '', 'tap', 'hold', or 'finishing' once a held button is released
      oNote: '',
    };
  }
  componentDidMount() {
    this.onPop = () => {
      if (this.skipPop) {
        this.skipPop = false;
        return;
      }
      if (!isRoot(this.state.screen)) this.back(true);
    };
    this.onInstallReady = (ev) => {
      ev.preventDefault();
      this.installEvent = ev;
      this.setState({ canInstall: true });
    };
    window.addEventListener('popstate', this.onPop);
    window.addEventListener('beforeinstallprompt', this.onInstallReady);
  }
  componentDidUpdate(_, prev) {
    const s = this.state;
    if (s.groups !== prev.groups || s.saved !== prev.saved || s.started !== prev.started) {
      if (!saveData({ started: s.started, groups: s.groups, saved: s.saved }))
        this.say(this.T("Couldn't save on this device. Free up some space."));
    }
    // One history entry stands for "inside a screen", so the phone's back button goes up instead of leaving.
    const was = isRoot(prev.screen),
      now = isRoot(s.screen);
    if (was && !now) window.history.pushState({}, '');
    else if (!was && now && !this.popped) {
      this.skipPop = true;
      window.history.back();
    } else if (!now && this.popped) window.history.pushState({}, '');
    if (s.screen !== prev.screen) this.popped = false;
  }
  back(popped) {
    const s = this.state;
    const parent = { create: 'groups', group: 'groups', settings: 'groups', languages: s.langFrom }[s.screen] || 'group';
    this.popped = !!popped;
    this.go(parent);
  }
  T(text, params) {
    return translate(this.state.lang, text, params);
  }
  setLangs(patch) {
    const s = this.state,
      n = Object.assign({ defLang: s.defLang, secLang: s.secLang, installed: s.installed, lang: s.lang }, patch);
    if (n.secLang === n.defLang) n.secLang = '';
    if (n.lang !== n.defLang && n.lang !== n.secLang) n.lang = n.defLang;
    if (this.rec || s.oNote) this.stopVoice();
    this.setState(n);
    saveLangs({ def: n.defLang, sec: n.secLang, installed: n.installed });
  }
  // The owner's name follows the language; everyone else's stays as typed.
  dn(x) {
    return x.id === 'u' ? this.T('You') : x.name;
  }
  async install(code, native) {
    if (this.state.installing) return;
    this.setState({ installing: code });
    try {
      await loadLanguage(code);
      this.setLangs({ installed: this.state.installed.concat([code]), secLang: this.state.secLang || code });
      this.say(this.T('{a} installed', { a: native }));
    } catch {
      this.say(this.T("Couldn't install {a}. Check your connection.", { a: native }));
    }
    this.setState({ installing: '' });
  }
  componentWillUnmount() {
    clearTimeout(this.t);
    clearTimeout(this.finishTimer);
    window.removeEventListener('popstate', this.onPop);
    window.removeEventListener('beforeinstallprompt', this.onInstallReady);
    const rec = this.rec;
    this.rec = null;
    if (rec) rec.abort();
  }
  stopVoice(note, keepNote = false) {
    const rec = this.rec;
    this.rec = null;
    if (rec) {
      try {
        rec.abort();
      } catch (err) {
        /* already stopped */
      }
    }
    clearTimeout(this.finishTimer);
    this.setState((st) => ({ voice: '', oNote: keepNote ? st.oNote : note || '' }));
  }
  startVoice(mode) {
    this.stopVoice();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const T = (en, p) => this.T(en, p);
    const blocked = T('The microphone is not available. Allow it in your browser, or type "2 masala dosa".');
    if (!SR) {
      this.stopVoice(blocked);
      return;
    }
    const rec = new SR();
    this.rec = rec;
    let heardAny = false;
    rec.lang = this.state.lang + '-IN';
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (ev) => {
      if (this.rec !== rec) return;
      heardAny = true;
      const heard = ev.results[ev.results.length - 1][0].transcript;
      this.setState((st) => {
        const out = readFood(st.oItems, heard, { voice: true, last: st.oLast, base: st.oBase, T });
        return { oItems: out.items, oLast: out.last, oBase: out.base, oNote: T('Heard "{a}". {b}', { a: heard.trim(), b: out.note }) };
      });
    };
    rec.onerror = (ev) => {
      if (this.rec !== rec) return;
      // While the button is held, silence is fine; onend decides what happens next.
      if (mode === 'hold' && (ev.error === 'no-speech' || ev.error === 'aborted')) return;
      this.stopVoice(
        ev.error === 'no-speech'
          ? T('Nothing heard. Tap the mic to try again.')
          : ev.error === 'network'
            ? T('Voice needs an internet connection. Try again, or type the food name.')
            : ev.error === 'language-not-supported'
              ? T("Voice doesn't support this language on your device. Type the food name instead.")
              : blocked,
      );
    };
    // Each phrase ends a session, so listen again until the person taps Stop or lets go.
    rec.onend = () => {
      if (this.rec !== rec) return;
      if (rec.released) {
        this.stopVoice(T('Nothing heard. Keep holding while you speak.'), heardAny);
        return;
      }
      try {
        rec.start();
      } catch (err) {
        this.stopVoice(T('Tap the mic to keep adding.'));
      }
    };
    try {
      rec.start();
      this.setState({ voice: mode, oNote: '' });
    } catch (err) {
      this.stopVoice(blocked);
    }
  }
  // Letting go ends the recording but keeps the last words, which arrive a moment later.
  releaseVoice() {
    const rec = this.rec;
    if (!rec || this.state.voice !== 'hold') return;
    rec.released = true;
    this.setState({ voice: 'finishing' });
    this.finishTimer = setTimeout(() => rec.onend(), 4000);
    rec.stop();
  }
  say(msg) {
    clearTimeout(this.t);
    this.setState({ toast: msg });
    this.t = setTimeout(() => this.setState({ toast: '' }), 2600);
  }
  go(screen, extra) {
    if (this.rec || this.state.oNote) this.stopVoice();
    this.setState(Object.assign({ screen: screen }, extra || {}));
  }
  group() {
    const s = this.state;
    return s.groups.find((g) => g.id === s.gid);
  }
  nm(g, id) {
    const x = g.members.find((mm) => mm.id === id);
    return x ? this.dn(x) : '?';
  }
  updGroup(fn) {
    this.setState((s) => ({ groups: s.groups.map((g) => (g.id === s.gid ? fn(g) : g)) }));
  }
  async installApp() {
    const ev = this.installEvent;
    if (!ev) return;
    ev.prompt();
    await ev.userChoice;
    this.installEvent = null;
    this.setState({ canInstall: false });
  }
  // Everything the screens show and do, worked out from the current state.
  view() {
    const s = this.state,
      T = (en, p) => this.T(en, p);
    const TYPES = {
      friends: { label: T('Friends'), bg: '#E0F2FE', fg: '#075985' },
      office: { label: T('Office'), bg: '#EDE9FE', fg: '#5B21B6' },
      relatives: { label: T('Relatives'), bg: '#FEF3C7', fg: '#92400E' },
    };
    const on = { bd: '#0F766E', bg: '#0F766E', fg: '#FFFFFF' },
      off = { bd: '#D1D5DB', bg: '#FFFFFF', fg: '#374151' };
    const seg = (p) => (p ? { bg: '#FFFFFF', fg: '#111827' } : { bg: 'transparent', fg: '#4B5563' });
    const amountNum = parseFloat(String(s.aAmount).replace(/,/g, '')) || 0;
    const g = this.group();
    const v = {
      isGroups: s.screen === 'groups',
      isCreate: s.screen === 'create',
      isGroup: s.screen === 'group',
      isOrder: s.screen === 'order',
      isAdd: s.screen === 'add',
      isSettle: s.screen === 'settle',
      isShare: s.screen === 'share',
      isSettings: s.screen === 'settings',
      toast: s.toast,
      today: shortDate(today(), s.lang) + ' ' + today().slice(0, 4),
      start: () => this.go('groups', { started: true }),
      ownerInitial: T('You').charAt(0),
      showInstall: !isInstalled(),
      installApp: () => this.installApp(),
      isLanguages: s.screen === 'languages',
      isWelcome: s.screen === 'welcome',
      langCode: s.lang,
      langName: LANGS.find((l) => l[0] === s.lang)[1],
      goLanguages: () => this.go('languages', { langFrom: s.screen }),
      onPhone: (ev) => this.setState({ phone: ev.target.value }),
      onOtp: (ev) => this.setState({ otp: ev.target.value }),
      signInGoogle: () => {
        this.go('groups');
        this.say(T('Signed in with Google. Your groups are synced.'));
      },
      sendOtp: () => this.setState({ step: 'otp' }),
      changeNumber: () => this.setState({ step: 'start', otp: '' }),
      verifyOtp: () => {
        this.go('groups', { step: 'start', otp: '' });
        this.say(T('Signed in. Your groups are synced.'));
      },
      goSettings: () => this.go('settings'),
      goCreate: () =>
        this.go('create', { cName: '', cType: 'friends', cMembers: [{ id: 'u', name: 'You', phone: '' }], mName: '', mPhone: '' }),
      back: () => this.back(),
      syncText: T('{n} groups', { n: s.groups.length }),
    };
    v.t = {};
    Object.keys(LABELS).forEach((k) => {
      v.t[k] = T(LABELS[k]);
    });
    v.t.installHint = T(
      s.canInstall ? 'Add BillAdda to your home screen. It works offline.' : 'Open your browser menu and choose "Add to Home screen".',
    );
    v.canInstall = s.canInstall;
    v.langRows = LANGS.map((l) => {
      const code = l[0],
        has = s.installed.indexOf(code) >= 0,
        busy = s.installing === code,
        isDef = s.defLang === code,
        isSec = s.secLang === code;
      return {
        code: code,
        native: l[1],
        meta:
          (code === 'en' ? '' : l[2] + ' · ') +
          T(busy ? 'Installing…' : isDef ? 'Default language' : isSec ? 'Second language' : has ? 'Installed' : 'Not installed'),
        bd: '#E5E7EB',
        bg: '#FFFFFF',
        fg: '#0F766E',
        showAct: !has && !busy,
        actText: T('Install'),
        actLabel: T('Install {a}', { a: l[1] }),
        act: () => this.install(code, l[1]),
        canRemove: has && !isDef && code !== 'en',
        removeLabel: T('Remove {a}', { a: l[1] }),
        remove: () => {
          this.setLangs({ installed: s.installed.filter((y) => y !== code), secLang: isSec ? '' : s.secLang });
          this.say(T('{a} removed', { a: l[1] }));
        },
      };
    });
    const ready = LANGS.filter((l) => s.installed.indexOf(l[0]) >= 0);
    const chip = (label, p, pick) => {
      const c = p ? on : off;
      return { label: label, pressed: p, bd: c.bd, bg: c.bg, fg: c.fg, pick: pick };
    };
    // Picking the current second language as default swaps the two.
    v.defOptions = ready.map((l) =>
      chip(l[1], s.defLang === l[0], () =>
        this.setLangs({ defLang: l[0], secLang: s.secLang === l[0] ? s.defLang : s.secLang, lang: l[0] }),
      ),
    );
    v.secOptions = ready
      .filter((l) => l[0] !== s.defLang)
      .map((l) => chip(l[1], s.secLang === l[0], () => this.setLangs({ secLang: l[0] })))
      .concat([chip(T('None'), !s.secLang, () => this.setLangs({ secLang: '' }))]);
    v.langPair = [s.defLang, s.secLang].map((code) => {
      const l = LANGS.find((x) => x[0] === code),
        p = !!l && s.lang === code,
        c = seg(p);
      return {
        label: l ? l[3] : '+',
        aria: l ? l[1] : T('Choose a second language'),
        pressed: p,
        bg: c.bg,
        fg: p ? '#0F766E' : c.fg,
        pick: () => {
          if (l) this.setLangs({ lang: code });
          else if (s.screen !== 'languages') this.go('languages', { langFrom: s.screen });
        },
      };
    });
    // Groups list
    v.filters = ['all', 'friends', 'office', 'relatives'].map((k) => {
      const p = s.filter === k,
        c = p ? on : off;
      return {
        label: k === 'all' ? T('All') : TYPES[k].label,
        pressed: p,
        bd: c.bd,
        bg: c.bg,
        fg: c.fg,
        pick: () => this.setState({ filter: k }),
      };
    });
    v.groupRows = s.groups
      .filter((x) => s.filter === 'all' || x.type === s.filter)
      .map((x) => {
        const t = TYPES[x.type],
          open = transfers(x, balances(x)).length;
        return {
          name: x.name,
          typeLabel: t.label,
          bg: t.bg,
          fg: t.fg,
          initial: x.name.charAt(0).toUpperCase(),
          total: formatRupees(total(x)),
          meta:
            T('{n} members', { n: x.members.length }) +
            ' · ' +
            (open ? T(open === 1 ? '{n} payment to settle' : '{n} payments to settle', { n: open }) : T('all settled')),
          open: () => this.go('group', { gid: x.id, gTab: 'expenses' }),
        };
      });
    v.noGroups = v.groupRows.length === 0;
    // Create group
    v.cName = s.cName;
    v.mName = s.mName;
    v.mPhone = s.mPhone;
    v.membersLabel = T('Members ({n})', { n: s.cMembers.length });
    v.onCName = (ev) => this.setState({ cName: ev.target.value });
    v.onMName = (ev) => this.setState({ mName: ev.target.value });
    v.onMPhone = (ev) => this.setState({ mPhone: ev.target.value });
    v.typeOptions = ['friends', 'office', 'relatives'].map((k) => {
      const p = s.cType === k,
        t = TYPES[k];
      return {
        label: t.label,
        pressed: p,
        bd: p ? t.fg : '#D1D5DB',
        bg: p ? t.bg : '#FFFFFF',
        fg: p ? t.fg : '#374151',
        pick: () => this.setState({ cType: k }),
      };
    });
    v.cMemberRows = s.cMembers.map((x) => ({
      name: this.dn(x),
      phone: x.id === 'u' ? T('Owner') : x.phone || T('No phone'),
      initial: this.dn(x).charAt(0).toUpperCase(),
      removable: x.id !== 'u',
      removeLabel: T('Remove {a}', { a: x.name }),
      remove: () => this.setState((st) => ({ cMembers: st.cMembers.filter((y) => y.id !== x.id) })),
    }));
    v.cantAddMember = !s.mName.trim();
    v.addMember = () => {
      if (!s.mName.trim()) return;
      this.setState((st) => ({
        cMembers: st.cMembers.concat([{ id: newId(), name: st.mName.trim(), phone: st.mPhone.trim() }]),
        mName: '',
        mPhone: '',
      }));
    };
    v.cantCreate = !s.cName.trim() || s.cMembers.length < 2;
    v.createGroup = () => {
      if (v.cantCreate) return;
      const id = newId();
      this.setState((st) => ({
        groups: [{ id: id, name: st.cName.trim(), type: st.cType, members: st.cMembers, expenses: [] }].concat(st.groups),
        gid: id,
        screen: 'group',
        gTab: 'expenses',
        filter: 'all',
      }));
      this.say(T('Group created'));
    };
    // Group-level screens
    Object.assign(v, {
      balanceRows: [],
      expenseRows: [],
      payerOptions: [],
      modeOptions: [],
      splitRows: [],
      transferRows: [],
      shareTabs: [],
      tableRows: [],
      groupTabs: [],
      orderRows: [],
      oItemRows: [],
      tabExpenses: true,
      tabFood: false,
      noOrders: false,
      noOItems: false,
      noExpenses: false,
      allSettled: false,
      showTable: false,
      showText: false,
    });
    if (g) {
      const b = balances(g),
        tr = transfers(g, b),
        tot = total(g);
      v.gName = g.name;
      v.gTypeLabel = TYPES[g.type].label;
      v.gMembersText = T('{n} members', { n: g.members.length });
      v.gTotal = formatRupees(tot);
      v.gSettleNote = tr.length
        ? T(tr.length === 1 ? '{n} payment settles everyone' : '{n} payments settle everyone', { n: tr.length })
        : T('Everyone is settled up');
      v.balanceRows = g.members.map((x) => {
        const n = Math.round(b[x.id].net * 100) / 100;
        return {
          name: this.dn(x),
          initial: this.dn(x).charAt(0).toUpperCase(),
          amount: Math.abs(n) < 0.5 ? '₹0' : formatRupees(Math.abs(n)),
          label: n > 0.5 ? T('gets back') : n < -0.5 ? T('owes') : T('settled up'),
          color: n > 0.5 ? '#0F766E' : n < -0.5 ? '#C2410C' : '#4B5563',
        };
      });
      v.noExpenses = g.expenses.length === 0;
      v.expenseRows = g.expenses.map((x) => {
        const pay = x.kind === 'payment',
          date = dateParts(x.date, s.lang);
        const among =
          x.among.length === g.members.length ? T('everyone ({n})', { n: x.among.length }) : x.among.map((id) => this.nm(g, id)).join(', ');
        return {
          day: date.day,
          month: date.month,
          desc: pay ? T('{a} paid {b}', { a: this.nm(g, x.paidBy), b: this.nm(g, x.among[0]) }) : x.desc,
          sub: pay ? T('Settlement') : T('Paid by {a} · split with {b}', { a: this.nm(g, x.paidBy), b: among }),
          amount: formatRupees(x.amount),
          hasItems: !pay && (x.items || []).length > 0,
          itemsLine: (x.items || []).map((i) => i.qty + '× ' + i.name).join(', '),
          titleColor: pay ? '#0F766E' : '#111827',
          removeLabel: T('Delete {a}', { a: pay ? T('Settlement') : x.desc }),
          editLabel: T('Edit {a}', { a: pay ? T('Settlement') : x.desc }),
          edit: () => {
            if (pay) {
              this.say(T("Settlements can't be edited. Delete it and mark it as paid again."));
              return;
            }
            const sel = {};
            x.among.forEach((id) => {
              sel[id] = true;
            });
            this.go('add', {
              editId: x.id,
              aAmount: String(x.amount),
              aDesc: x.desc,
              aPaidBy: x.paidBy,
              aMode: x.among.length === g.members.length ? 'all' : 'selected',
              aSel: sel,
              aItems: (x.items || []).map((i) => Object.assign({}, i)),
              aItemName: '',
            });
          },
          remove: () => {
            this.updGroup((gg) => Object.assign({}, gg, { expenses: gg.expenses.filter((y) => y.id !== x.id) }));
            this.say(T('Deleted "{a}"', { a: pay ? T('Settlement') : x.desc }));
          },
        };
      });
      v.goShare = () => this.go('share', { shareView: 'table' });
      v.goSettle = () => this.go('settle');
      v.goAdd = () => {
        const sel = {};
        g.members.forEach((x) => {
          sel[x.id] = true;
        });
        this.go('add', {
          editId: null,
          aAmount: '',
          aDesc: '',
          aPaidBy: g.members[0].id,
          aMode: 'all',
          aSel: sel,
          aItems: [],
          aItemName: '',
        });
      };
      v.addTitle = T(s.editId ? 'Edit expense' : 'Add expense');
      v.saveLabel = T(s.editId ? 'Save changes' : 'Save expense');
      // Add expense
      v.aAmount = s.aAmount;
      v.aDesc = s.aDesc;
      v.onAmount = (ev) => this.setState({ aAmount: ev.target.value.replace(/[^0-9.,]/g, '') });
      v.onDesc = (ev) => this.setState({ aDesc: ev.target.value });
      v.aItemName = s.aItemName;
      v.onItemName = (ev) => this.setState({ aItemName: ev.target.value });
      v.cantAddItem = !s.aItemName.trim();
      v.addItem = () => {
        const nm = s.aItemName.trim();
        if (!nm) return;
        const hit = s.aItems.find((y) => y.name.toLowerCase() === nm.toLowerCase());
        if (hit) {
          this.setState((st) => ({
            aItems: st.aItems.map((y) => (y.id === hit.id ? Object.assign({}, y, { qty: y.qty + 1 }) : y)),
            aItemName: '',
          }));
          return;
        }
        const id = newId();
        this.setState((st) => ({ aItems: st.aItems.concat([{ id: id, name: nm, qty: 1 }]), aItemName: '' }));
      };
      v.itemRows = s.aItems.map((it) => ({
        name: it.name,
        qty: it.qty,
        decLabel: T(it.qty > 1 ? 'One less {a}' : 'Remove {a}', { a: it.name }),
        incLabel: T('One more {a}', { a: it.name }),
        dec: () =>
          this.setState((st) => ({
            aItems: st.aItems.map((y) => (y.id === it.id ? Object.assign({}, y, { qty: y.qty - 1 }) : y)).filter((y) => y.qty > 0),
          })),
        inc: () =>
          this.setState((st) => ({ aItems: st.aItems.map((y) => (y.id === it.id ? Object.assign({}, y, { qty: y.qty + 1 }) : y)) })),
      }));
      v.payerOptions = g.members.map((x) => {
        const p = s.aPaidBy === x.id,
          c = p ? on : off;
        return { name: this.dn(x), pressed: p, bd: c.bd, bg: c.bg, fg: c.fg, pick: () => this.setState({ aPaidBy: x.id }) };
      });
      v.modeOptions = [
        ['all', T('Everyone')],
        ['selected', T('Only selected')],
      ].map((o) => {
        const p = s.aMode === o[0],
          c = seg(p);
        return {
          label: o[1],
          pressed: p,
          bg: c.bg,
          fg: c.fg,
          pick: () => {
            if (o[0] === 'all') {
              const sel = {};
              g.members.forEach((x) => {
                sel[x.id] = true;
              });
              this.setState({ aMode: 'all', aSel: sel });
            } else this.setState({ aMode: 'selected' });
          },
        };
      });
      const chosen = g.members.filter((x) => s.aSel[x.id]);
      const each = chosen.length ? amountNum / chosen.length : 0;
      v.splitRows = g.members.map((x) => {
        const c = !!s.aSel[x.id];
        return {
          name: this.dn(x),
          checked: c,
          share: c ? formatRupees(each) : '—',
          nameColor: c ? '#111827' : '#6B7280',
          toggle: () =>
            this.setState((st) => {
              const sel = Object.assign({}, st.aSel);
              sel[x.id] = !sel[x.id];
              const all = g.members.every((y) => sel[y.id]);
              return { aSel: sel, aMode: all && st.aMode === 'all' ? 'all' : 'selected' };
            }),
        };
      });
      v.splitSummary = chosen.length
        ? T(chosen.length === 1 ? 'Split equally between {n} person · {a} each' : 'Split equally between {n} people · {a} each', {
            n: chosen.length,
            a: formatRupees(each),
          })
        : T('Tick at least one person');
      v.cantSave = !(amountNum > 0) || !s.aDesc.trim() || chosen.length === 0;
      v.saveExpense = () => {
        if (v.cantSave) return;
        if (s.editId) {
          const upd = { desc: s.aDesc.trim(), amount: amountNum, paidBy: s.aPaidBy, among: chosen.map((x) => x.id), items: s.aItems };
          this.updGroup((gg) =>
            Object.assign({}, gg, { expenses: gg.expenses.map((y) => (y.id === s.editId ? Object.assign({}, y, upd) : y)) }),
          );
          this.go('group', { editId: null });
          this.say(T('Updated {a} · paid by {b}', { a: upd.desc, b: this.nm(g, upd.paidBy) }));
          return;
        }
        const ex = {
          id: newId(),
          desc: s.aDesc.trim(),
          amount: amountNum,
          paidBy: s.aPaidBy,
          among: chosen.map((x) => x.id),
          items: s.aItems,
          date: today(),
          kind: 'expense',
        };
        this.updGroup((gg) => Object.assign({}, gg, { expenses: [ex].concat(gg.expenses) }));
        this.go('group');
        this.say(T('Added {a} for {b}', { a: formatRupees(amountNum), b: ex.desc }));
      };
      // Food orders
      const orders = g.orders || [];
      const count = (list) => list.reduce((t, i) => t + i.qty, 0);
      const priced = (i) => parseFloat(String(i.price || '').replace(/,/g, '')) || 0;
      const cost = (list) => list.reduce((t, i) => t + i.qty * priced(i), 0);
      const unpriced = (list) => list.filter((i) => !priced(i)).length;
      const priceNote = (list) => (list.length && unpriced(list) ? T('{n} without a price', { n: unpriced(list) }) : '');
      const countText = (n) => T(n === 1 ? '{n} item' : '{n} items', { n: n });
      v.tabExpenses = s.gTab !== 'food';
      v.tabFood = s.gTab === 'food';
      v.groupTabs = [
        ['expenses', T('Expenses')],
        ['food', T('Food orders') + ' (' + orders.length + ')'],
      ].map((o) => {
        const p = s.gTab === o[0],
          c = seg(p);
        return { label: o[1], pressed: p, bg: c.bg, fg: c.fg, pick: () => this.setState({ gTab: o[0] }) };
      });
      v.noOrders = orders.length === 0;
      const deleteOrder = (o) => {
        if (!window.confirm(T('Delete "{a}" and everything in it?', { a: o.name }))) return;
        this.updGroup((gg) => Object.assign({}, gg, { orders: (gg.orders || []).filter((y) => y.id !== o.id) }));
        this.say(T('Deleted "{a}"', { a: o.name }));
      };
      v.orderRows = orders.map((o) => ({
        id: o.id,
        name: o.name,
        meta: shortDate(o.date, s.lang) + ' · ' + countText(count(o.items)),
        priced: cost(o.items) > 0,
        priceNote: cost(o.items) ? priceNote(o.items) : '',
        total: cost(o.items) ? formatRupees(cost(o.items)) : T('No price yet'),
        lines: o.items.map((i) => ({ id: i.id, qty: i.qty, name: i.name, amount: priced(i) ? formatRupees(i.qty * priced(i)) : '–' })),
        editLabel: T('Edit {a}', { a: o.name }),
        removeLabel: T('Delete {a}', { a: o.name }),
        edit: () =>
          this.go('order', {
            oEditId: o.id,
            oName: o.name,
            oItems: o.items.map((i) => Object.assign({}, i)),
            oItemName: '',
            oLast: null,
            oBase: 0,
          }),
        remove: () => deleteOrder(o),
      }));
      v.goOrder = () => this.go('order', { oEditId: null, oName: '', oItems: [], oItemName: '', oLast: null, oBase: 0 });
      v.orderTitle = T(s.oEditId ? 'Edit food order' : 'New food order');
      v.orderSaveLabel = T(s.oEditId ? 'Save changes' : 'Order');
      v.oName = s.oName;
      v.oItemName = s.oItemName;
      v.onOName = (ev) => this.setState({ oName: ev.target.value });
      v.onOItemName = (ev) => this.setState({ oItemName: ev.target.value });
      v.cantAddOItem = !s.oItemName.trim();
      v.addOItem = () => {
        if (!s.oItemName.trim()) return;
        const out = readFood(s.oItems, s.oItemName, { last: s.oLast, base: s.oBase, T });
        this.setState({ oItems: out.items, oLast: out.last, oBase: out.base, oItemName: '', oNote: out.note });
      };
      v.tapping = s.voice === 'tap';
      v.holding = s.voice === 'hold';
      v.holdLabel = T(v.holding ? 'Listening. Let go to add' : s.voice === 'finishing' ? 'Adding…' : 'Hold to talk');
      v.holdStart = () => this.startVoice('hold');
      v.holdEnd = () => this.releaseVoice();
      v.micLabel = T(v.tapping ? 'Listening. Tap to stop' : 'Speak your order');
      v.voiceNote = s.oNote || T('Say or type "2 masala dosa", then "make it 4", "one more coffee" or "remove coffee".');
      v.toggleVoice = () => {
        if (v.tapping) this.stopVoice();
        else this.startVoice('tap');
      };
      const step = (id, by) =>
        this.setState((st) => ({
          oItems: st.oItems.map((y) => (y.id === id ? Object.assign({}, y, { qty: y.qty + by }) : y)).filter((y) => y.qty > 0),
        }));
      v.noOItems = s.oItems.length === 0;
      v.oCountLabel = s.oItems.length ? T('Your order') + ' · ' + countText(count(s.oItems)) : T('Your order');
      v.oTotal = formatRupees(cost(s.oItems));
      v.oPriceNote = priceNote(s.oItems) || T('Prices are optional. You can add them later.');
      v.oItemRows = s.oItems.map((it) => ({
        id: it.id,
        removeLabel: T('Remove {a}', { a: it.name }),
        remove: () =>
          this.setState((st) => ({
            oItems: st.oItems.filter((y) => y.id !== it.id),
            oLast: st.oLast === it.id ? null : st.oLast,
            oBase: st.oLast === it.id ? 0 : st.oBase,
            oNote: T('Removed {a}', { a: it.name }),
          })),
        name: it.name,
        price: it.price || '',
        priceLabel: T('Price of one {a}', { a: it.name }),
        lineTotal: priced(it) ? formatRupees(it.qty * priced(it)) : '',
        onPrice: (ev) => {
          const val = ev.target.value.replace(/[^0-9.,]/g, '');
          this.setState((st) => ({ oItems: st.oItems.map((y) => (y.id === it.id ? Object.assign({}, y, { price: val }) : y)) }));
        },
        qty: it.qty,
        decLabel: T(it.qty > 1 ? 'One less {a}' : 'Remove {a}', { a: it.name }),
        incLabel: T('One more {a}', { a: it.name }),
        dec: () => step(it.id, -1),
        inc: () => step(it.id, 1),
      }));
      v.cantSaveOrder = s.voice === 'finishing' || (s.oItems.length === 0 && !s.oItemName.trim());
      v.saveOrder = () => {
        if (v.cantSaveOrder) return;
        const items = readFood(s.oItems, s.oItemName, { last: s.oLast, base: s.oBase, T }).items;
        if (!items.length) {
          this.setState({ oItems: items, oItemName: '' });
          this.say(T('Add at least one food item first.'));
          return;
        }
        if (s.oEditId) {
          this.updGroup((gg) =>
            Object.assign({}, gg, {
              orders: gg.orders.map((y) =>
                y.id === s.oEditId ? Object.assign({}, y, { name: s.oName.trim() || y.name, items: items }) : y,
              ),
            }),
          );
          this.go('group', { gTab: 'food', oEditId: null });
          this.say(T('Food order updated'));
          return;
        }
        const od = { id: newId(), name: s.oName.trim() || T('Food order {n}', { n: orders.length + 1 }), date: today(), items: items };
        this.updGroup((gg) => Object.assign({}, gg, { orders: [od].concat(gg.orders || []) }));
        this.go('group', { gTab: 'food' });
        this.say(T('Saved {a} · {b}', { a: od.name, b: countText(count(items)) }));
      };
      // Settle up
      v.allSettled = tr.length === 0;
      v.settleIntro = tr.length
        ? T('These {n} payments settle everyone, using the fewest transfers. Tap Paid when the money changes hands.', { n: tr.length })
        : T('Nobody owes anything in this group right now.');
      v.transferRows = tr.map((t) => ({
        from: this.nm(g, t.from),
        to: this.nm(g, t.to),
        amount: formatRupees(t.amt),
        line: T('{a} pays {b}', { a: this.nm(g, t.from), b: this.nm(g, t.to) }),
        markPaid: () => {
          const pay = {
            id: newId(),
            desc: 'Payment',
            amount: Math.round(t.amt * 100) / 100,
            paidBy: t.from,
            among: [t.to],
            date: today(),
            kind: 'payment',
          };
          this.updGroup((gg) => Object.assign({}, gg, { expenses: [pay].concat(gg.expenses) }));
          this.say(T('{a} paid {b} {c}', { a: this.nm(g, t.from), b: this.nm(g, t.to), c: formatRupees(t.amt) }));
        },
      }));
      // Share
      v.shareTabs = [
        ['table', T('Table')],
        ['text', T('WhatsApp text')],
      ].map((o) => {
        const p = s.shareView === o[0],
          c = seg(p);
        return { label: o[1], pressed: p, bg: c.bg, fg: c.fg, pick: () => this.setState({ shareView: o[0] }) };
      });
      v.showTable = s.shareView === 'table';
      v.showText = s.shareView === 'text';
      v.tableRows = g.members.map((x) => {
        const n = Math.round(b[x.id].net * 100) / 100;
        return {
          name: this.dn(x),
          spent: formatRupees(b[x.id].spent),
          share: formatRupees(b[x.id].share),
          balance: Math.abs(n) < 0.5 ? '₹0' : (n > 0 ? '+' : '−') + formatRupees(Math.abs(n)),
          color: n > 0.5 ? '#0F766E' : n < -0.5 ? '#C2410C' : '#4B5563',
        };
      });
      const lines = ['*' + g.name + '* (' + TYPES[g.type].label + ')', T('Total spent') + ': ' + formatRupees(tot), ''];
      g.members.forEach((x) => {
        const n = Math.round(b[x.id].net * 100) / 100;
        lines.push(
          this.dn(x) +
            ': ' +
            (n > 0.5 ? T('gets back') + ' ' + formatRupees(n) : n < -0.5 ? T('owes') + ' ' + formatRupees(-n) : T('settled up')),
        );
      });
      lines.push('', tr.length ? '*' + T('To settle') + '*' : T('Everyone is settled up'));
      tr.forEach((t) => lines.push('• ' + T('{a} pays {b}', { a: this.nm(g, t.from), b: this.nm(g, t.to) }) + ' ' + formatRupees(t.amt)));
      v.waText = lines.join('\n');
      v.sendWhatsApp = () => openWhatsApp(v.waText);
      v.downloadImage = async () => {
        try {
          await saveSummaryImage({
            title: g.name,
            date: v.today,
            headers: [T('Member'), T('Spent'), T('Their share'), T('Balance')],
            rows: v.tableRows,
            total: [T('Total'), v.gTotal, v.gTotal],
            settleTitle: tr.length ? T('To settle') : T('Everyone is settled up'),
            settle: v.transferRows.map((x) => x.line + '  ' + x.amount),
          });
          this.say(T('Image saved'));
        } catch {
          this.say(T("Couldn't save the image. Try again."));
        }
      };
      v.deleteGroup = () => {
        if (!window.confirm(T('Delete "{a}" and everything in it?', { a: g.name }))) return;
        this.go('groups', { groups: s.groups.filter((x) => x.id !== g.id), gid: null });
      };
      v.saveForLater = () => {
        this.setState((st) => ({
          saved: [{ id: newId(), title: g.name, date: today(), count: g.members.length, text: v.waText }].concat(st.saved),
        }));
        this.say(T('Kept in Profile for later'));
      };
    }
    // Saved
    v.noSaved = s.saved.length === 0;
    v.savedRows = s.saved.map((k) => ({
      title: k.title,
      meta: T('Kept on {d} · {n} members', { d: shortDate(k.date, s.lang), n: k.count }),
      removeLabel: T('Remove {a}', { a: k.title }),
      forward: () => openWhatsApp(k.text),
      remove: () => this.setState((st) => ({ saved: st.saved.filter((y) => y.id !== k.id) })),
    }));
    return v;
  }
  render() {
    const v = this.view();
    const Screen = SCREENS[this.state.screen];
    return (
      <div className="app" lang={v.langCode}>
        <Screen v={v} />
        {v.toast && (
          <div className="toast" role="status">
            {v.toast}
          </div>
        )}
      </div>
    );
  }
}
