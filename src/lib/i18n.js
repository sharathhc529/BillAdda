// English text is the key. A missing translation falls back to English.
export const LANGS = [
  ['en', 'English', 'English', 'EN'],
  ['kn', 'ಕನ್ನಡ', 'Kannada', 'ಕ'],
  ['hi', 'हिन्दी', 'Hindi', 'हि'],
  ['ta', 'தமிழ்', 'Tamil', 'த'],
  ['te', 'తెలుగు', 'Telugu', 'తె'],
];

// Each language is its own file, fetched only when someone installs it.
const loaders = {
  kn: () => import('../locales/kn.json'),
  hi: () => import('../locales/hi.json'),
  ta: () => import('../locales/ta.json'),
  te: () => import('../locales/te.json'),
};
const packs = {};

export async function loadLanguage(code) {
  if (code === 'en' || packs[code]) return;
  packs[code] = (await loaders[code]()).default;
}

export function translate(lang, text, params = {}) {
  const found = packs[lang]?.[text] ?? text;
  return found.replace(/\{(\w)\}/g, (hole, key) => (key in params ? String(params[key]) : hole));
}

// Labels used directly by the screens, as v.t.<name>.
export const LABELS = {
  spentCol: 'Spent',
  noGroupsHereYet: 'No groups here yet.',
  nothingKeptYet: 'Nothing kept yet. Use "Keep for later" on a group\'s Share screen.',
  splitGroupExpensesAndShareThe: 'Split group expenses and share the list on WhatsApp.',
  groups: 'Groups',
  profileAndSavedLists: 'Profile and saved lists',
  spent: 'spent',
  createGroup: 'Create group',
  groupName: 'Group name',
  eGCoorgWeekend: 'e.g. Coorg weekend',
  type: 'Type',
  addAMember: 'Add a member',
  name: 'Name',
  phoneOptional: 'Phone (optional)',
  add: 'Add',
  membersDonTNeedTheApp: "Members don't need the app. The phone number is only used to share the list on WhatsApp.",
  share: 'Share',
  totalSpent: 'Total spent',
  balances: 'Balances',
  expenses: 'Expenses',
  noExpensesYetAddTheFirst: 'No expenses yet. Add the first one below.',
  settleUp: 'Settle up',
  addExpense: 'Add expense',
  savedOrders: 'Saved orders',
  noFoodOrdersYetStartThe: 'No food orders yet. Start the first one below.',
  edit: 'Edit',
  newFoodOrder: 'New food order',
  orderNameOptional: 'Order name (optional)',
  eGFridayLunch: 'e.g. Friday lunch',
  foodName: 'Food name',
  eGMasalaDosa: 'e.g. Masala dosa',
  addAFoodNameToStart: 'Add a food name to start the list.',
  amount: 'Amount',
  whatWasItFor: 'What was it for?',
  eGDinnerCabTickets: 'e.g. Dinner, cab, tickets',
  foodOrderedOptional: 'Food ordered (optional)',
  eGChickenBiryani: 'e.g. Chicken biryani',
  paidBy: 'Paid by',
  splitBetween: 'Split between',
  paid: 'Paid',
  everyoneIsSettledUp: 'Everyone is settled up',
  shareThisSummary: 'Share this summary',
  member: 'Member',
  theirShare: 'Their share',
  balance: 'Balance',
  total: 'Total',
  toSettle: 'To settle',
  sendOnWhatsapp: 'Send on WhatsApp',
  saveImage: 'Save image',
  keepForLater: 'Keep for later',
  keptListsAreInProfileReady: 'Kept lists are in Profile, ready to forward again.',
  profile: 'Profile',
  youOwner: 'You (owner)',
  keptForLater: 'Kept for later',
  forward: 'Forward',
  back: 'Back',
  backToGroups: 'Back to groups',
  backToFoodOrders: 'Back to food orders',
  language: 'Language',
  languageIntro: 'Pick the two languages for the switch at the top. It changes the app, the shared list and voice.',
  defaultLanguage: 'Default language',
  secondLanguage: 'Second language',
  allLanguages: 'All languages',
  pricesOptional: 'Prices are optional. You can add them later.',
  priceEach: 'Price each',
  getStarted: 'Get started',
  noAccount: 'Your groups are saved only on this device. No account needed.',
  savedOnThisDevice: 'Saved on this device',
  installApp: 'Install app',
  deleteGroup: 'Delete group',
  deleteOrder: 'Delete order',
};
