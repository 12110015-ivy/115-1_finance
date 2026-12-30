import { firebaseConfig } from './firebase-config.js';

// ============================================================================
// 1. 常數、預設分類與測試範例資料（與正式資料完全區隔）
// ============================================================================
const DEMO_STORAGE_KEY = 'wealthnote_demo_v1';
const SETTINGS_STORAGE_KEY = 'wealthnote_ui_prefs_v1';

const DEFAULT_CATEGORIES = [
  { id: 'cat-food', name: '餐飲', kind: 'expense', icon: '🍽️', order: 1, archived: false },
  { id: 'cat-transport', name: '交通', kind: 'expense', icon: '🚇', order: 2, archived: false },
  { id: 'cat-shopping', name: '購物', kind: 'expense', icon: '🛍️', order: 3, archived: false },
  { id: 'cat-housing', name: '居住', kind: 'expense', icon: '🏠', order: 4, archived: false },
  { id: 'cat-daily', name: '日用', kind: 'expense', icon: '🧴', order: 5, archived: false },
  { id: 'cat-fun', name: '娛樂', kind: 'expense', icon: '🎮', order: 6, archived: false },
  { id: 'cat-med', name: '醫療', kind: 'expense', icon: '🏥', order: 7, archived: false },
  { id: 'cat-edu', name: '教育', kind: 'expense', icon: '📚', order: 8, archived: false },
  { id: 'cat-ins', name: '保險', kind: 'expense', icon: '🛡️', order: 9, archived: false },
  { id: 'cat-clothes', name: '衣服', kind: 'expense', icon: '👕', order: 10, archived: false },
  { id: 'cat-karaoke', name: '卡拉OK', kind: 'expense', icon: '🎤', order: 11, archived: false },
  { id: 'cat-xmas-gift', name: '聖誕禮物', kind: 'expense', icon: '🎄', order: 12, archived: false },
  { id: 'cat-rent', name: '房租', kind: 'expense', icon: '🔑', order: 13, archived: false },
  { id: 'cat-exp-other', name: '其他支出', kind: 'expense', icon: '📦', order: 14, archived: false },
  { id: 'cat-salary', name: '薪資／打工', kind: 'income', icon: '💼', order: 1, archived: false },
  { id: 'cat-bonus', name: '獎金', kind: 'income', icon: '🎁', order: 2, archived: false },
  { id: 'cat-inv-inc', name: '投資收益', kind: 'income', icon: '🪙', order: 3, archived: false },
  { id: 'cat-inc-other', name: '其他收入', kind: 'income', icon: '✨', order: 4, archived: false },
];

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function monthStr(offsetMonths = 0) {
  const d = new Date();
  d.setMonth(d.getMonth() + offsetMonths);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function dateInMonth(offsetMonths, day) {
  return `${monthStr(offsetMonths)}-${String(day).padStart(2, '0')}`;
}

function createSeedDemoData() {
  const curMonth = monthStr(0);
  const prevMonth = monthStr(-1);
  const twoMonthsAgo = monthStr(-2);
  const today = todayStr();

  return {
    profile: {
      displayName: '測試使用者（Demo）',
      baseCurrency: 'TWD',
      onboardingDismissed: false,
      settings: {
        theme: 'light',
        twStockColor: true,
        costMethod: 'avg',
        driftThreshold: 5,
        concentrationThreshold: 20,
      },
    },
    accounts: [
      { id: 'acc-cash', name: '錢包現金', institution: '現金', type: 'cash', currency: 'TWD', openingBalance: 12000, horizon: 'short', includeInNetWorth: true, archived: false },
      { id: 'acc-bank', name: '薪轉活存', institution: '國泰世華', type: 'bank', currency: 'TWD', openingBalance: 145000, horizon: 'short', includeInNetWorth: true, archived: false },
      { id: 'acc-broker', name: '台股證券戶', institution: '富邦證券', type: 'broker', currency: 'TWD', openingBalance: 180000, horizon: 'long', includeInNetWorth: true, archived: false },
      { id: 'acc-usd', name: '外幣存款', institution: '玉山銀行', type: 'fx', currency: 'USD', openingBalance: 100000, horizon: 'mid', includeInNetWorth: true, archived: false },
    ],
    categories: structuredClone(DEFAULT_CATEGORIES),
    transactions: [
      { id: 'tx-1', type: 'income', amount: 28000, currency: 'TWD', accountId: 'acc-bank', toAccountId: '', categoryId: 'cat-salary', date: dateInMonth(0, 5), note: '本月打工薪資入帳', tags: ['固定收入'] },
      { id: 'tx-2', type: 'expense', amount: 145, currency: 'TWD', accountId: 'acc-cash', toAccountId: '', categoryId: 'cat-food', date: today, note: '午餐便當與無糖綠茶', tags: ['飲食'] },
      { id: 'tx-3', type: 'expense', amount: 1280, currency: 'TWD', accountId: 'acc-bank', toAccountId: '', categoryId: 'cat-transport', date: dateInMonth(0, 3), note: 'TPASS 通勤月票', tags: ['通勤'] },
      { id: 'tx-4', type: 'expense', amount: 2400, currency: 'TWD', accountId: 'acc-bank', toAccountId: '', categoryId: 'cat-shopping', date: dateInMonth(0, 8), note: '球鞋與生活用品', tags: [] },
      { id: 'tx-5', type: 'expense', amount: 650, currency: 'TWD', accountId: 'acc-cash', toAccountId: '', categoryId: 'cat-fun', date: dateInMonth(0, 10), note: '電影票與爆米花', tags: [] },
      { id: 'tx-6', type: 'transfer', amount: 10000, currency: 'TWD', accountId: 'acc-bank', toAccountId: 'acc-broker', date: dateInMonth(0, 6), note: '轉入證券戶備用投資金', tags: [] },
      { id: 'tx-7', type: 'income', amount: 26500, currency: 'TWD', accountId: 'acc-bank', toAccountId: '', categoryId: 'cat-salary', date: dateInMonth(-1, 5), note: '上月打工薪資', tags: [] },
      { id: 'tx-8', type: 'expense', amount: 6200, currency: 'TWD', accountId: 'acc-bank', toAccountId: '', categoryId: 'cat-food', date: dateInMonth(-1, 15), note: '上月餐飲彙總', tags: [] },
      { id: 'tx-9', type: 'expense', amount: 4500, currency: 'TWD', accountId: 'acc-bank', toAccountId: '', categoryId: 'cat-housing', date: dateInMonth(-1, 2), note: '房租分攤', tags: [] },
      { id: 'tx-10', type: 'income', amount: 25000, currency: 'TWD', accountId: 'acc-bank', toAccountId: '', categoryId: 'cat-salary', date: dateInMonth(-2, 5), note: '前月打工薪資', tags: [] },
      { id: 'tx-11', type: 'expense', amount: 9800, currency: 'TWD', accountId: 'acc-bank', toAccountId: '', categoryId: 'cat-food', date: dateInMonth(-2, 18), note: '前月餐飲與聚會', tags: [] },
    ],
    trades: [
      { id: 'tr-1', accountId: 'acc-broker', symbol: '2330', name: '台積電', market: 'TW', side: 'buy', quantity: 100, price: 960, fee: 136, tax: 0, date: dateInMonth(-2, 12) },
      { id: 'tr-2', accountId: 'acc-broker', symbol: '2317', name: '鴻海', market: 'TW', side: 'buy', quantity: 200, price: 185, fee: 52, tax: 0, date: dateInMonth(-1, 9) },
      { id: 'tr-3', accountId: 'acc-broker', symbol: '2454', name: '聯發科', market: 'TW', side: 'buy', quantity: 50, price: 1320, fee: 94, tax: 0, date: dateInMonth(-1, 20) },
      { id: 'tr-4', accountId: 'acc-broker', symbol: '2330', name: '台積電', market: 'TW', side: 'cashDividend', quantity: 100, price: 4, fee: 0, tax: 0, date: dateInMonth(0, 11) },
    ],
    assets: [
      { id: 'ast-1', type: 'other', name: '定期儲蓄小豬撲滿', value: 15000, currency: 'TWD', valuedAt: today },
    ],
    marketPrices: {
      '2330': { name: '台積電', close: 1080, priceDate: today, source: '範例收盤價（非即時報價）' },
      '2317': { name: '鴻海', close: 200, priceDate: today, source: '範例收盤價（非即時報價）' },
      '2454': { name: '聯發科', close: 1274, priceDate: today, source: '範例收盤價（非即時報價）' },
    },
    fxRates: {
      USDTWD: { rate: 32.5, rateDate: today, source: '範例參考匯率' },
      JPYTWD: { rate: 0.215, rateDate: today, source: '範例參考匯率' },
      EURTWD: { rate: 34.8, rateDate: today, source: '範例參考匯率' },
      HKDTWD: { rate: 4.18, rateDate: today, source: '範例參考匯率' },
    },
    fxTrades: [
      { id: 'fx-1', side: 'buy', currency: 'USD', foreignAmount: 50000, rate: 32.1, twdAmount: 16050, date: dateInMonth(-1, 14), note: '定期換匯美金（500.00 USD）' },
    ],
    allocationTargets: {
      targets: { cash: 40, stock: 55, other: 5 },
      driftThreshold: 5,
    },
    budgets: {
      [curMonth]: {
        total: 15000,
        rollover: false,
        byCategory: {
          'cat-food': 6000,
          'cat-transport': 2000,
          'cat-shopping': 3000,
          'cat-fun': 2000,
        },
      },
      [prevMonth]: { total: 15000, rollover: false, byCategory: {} },
    },
    goals: [
      { id: 'goal-grad', name: '明年 6 月資產成長 10%（至少存到 40 萬）', targetAmount: 400000, baseAmount: 363000, deadline: '2027-06-30', horizon: 'short', accountIds: [] },
    ],
    recurring: [
      { id: 'rec-1', title: 'TPASS 通勤月票', type: 'expense', amount: 1200, categoryId: 'cat-transport', accountId: 'acc-bank', dayOfMonth: 1 },
    ],
    snapshots: [
      { date: dateInMonth(-2, 28), netWorth: 342000, assets: 342000, liabilities: 0, byClass: { cash: 185000, stock: 142000, other: 15000 } },
      { date: dateInMonth(-1, 28), netWorth: 363000, assets: 363000, liabilities: 0, byClass: { cash: 192000, stock: 156000, other: 15000 } },
      { date: today, netWorth: 382000, assets: 382000, liabilities: 0, byClass: { cash: 186000, stock: 181000, other: 15000 } },
    ],
  };
}

// ============================================================================
// 2. 應用程式狀態與 Firebase 連線管理
// ============================================================================
const state = {
  mode: 'demo', // 'demo' | 'firebase'
  user: null,
  fb: null, // { app, auth, db, ... }
  data: createSeedDemoData(),
  route: '/',
  homeAllocTab: 'class',
  insightsTab: 'finance',
  portfolioMarketTab: 'all',
  txSearch: { month: monthStr(0), categoryId: '', accountId: '', minAmount: '', maxAmount: '', keyword: '' },
  txViewTab: 'list', // 'list' | 'report' | 'recurring' | 'csv'
  charts: {},
};

// ============================================================================
// 3. 純函式模組：防呆驗證、金額換算、持股績效、XIRR、配置、風險與試算
// ============================================================================

export function parseIntAmount(raw, allowNegative = false) {
  if (raw === null || raw === undefined || String(raw).trim() === '') {
    return { ok: false, error: '金額不可為空白。' };
  }
  const num = Number(raw);
  if (!Number.isFinite(num) || !Number.isInteger(num)) {
    return { ok: false, error: '金額必須為整數（新台幣元）。' };
  }
  if (!allowNegative && num <= 0) {
    return { ok: false, error: '金額必須大於 0。' };
  }
  return { ok: true, value: num };
}

export function formatMoney(amountInt, showSign = false) {
  const n = Math.round(Number(amountInt) || 0);
  const absStr = Math.abs(n).toLocaleString('zh-TW');
  if (n < 0) return `-$${absStr}`;
  if (showSign && n > 0) return `+$${absStr}`;
  return `$${absStr}`;
}

export function formatStockMoney(amountInt, market = 'TW', showSign = false) {
  if (market !== 'US') return formatMoney(amountInt, showSign);
  const dollars = (Number(amountInt) || 0) / 100;
  const absStr = Math.abs(dollars).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (dollars < 0) return `-US$${absStr}`;
  if (showSign && dollars > 0) return `+US$${absStr}`;
  return `US$${absStr}`;
}

export function formatPct(val, showSign = true) {
  const n = Number(val) || 0;
  const fixed = Math.abs(n).toFixed(2);
  if (n < 0) return `-${fixed}%`;
  if (showSign && n > 0) return `+${fixed}%`;
  return `${fixed}%`;
}

export function toTwdInt(amountInt, currency, fxRates) {
  if (!currency || currency === 'TWD') return Math.round(amountInt);
  if (currency === 'USD') {
    const rate = fxRates?.USDTWD?.rate || 32.5;
    return Math.round((amountInt / 100) * rate);
  }
  return Math.round(amountInt);
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function isPriceStale(priceDateStr) {
  if (!priceDateStr) return true;
  const today = new Date(todayStr() + 'T00:00:00');
  const pDate = new Date(priceDateStr + 'T00:00:00');
  const diffDays = Math.floor((today - pDate) / (1000 * 60 * 60 * 24));
  // 若超過 3 天（涵蓋週末兩天）或非週末超過 1 天則提醒
  const day = today.getDay();
  const maxAllowed = (day === 0 || day === 1) ? 3 : 1;
  return diffDays > maxAllowed;
}

/**
 * XIRR 求解（牛頓法＋二分法備援），現金流為 { amount, date }
 */
export function computeXIRR(cashFlows) {
  if (!cashFlows || cashFlows.length < 2) return null;
  const hasPos = cashFlows.some((c) => c.amount > 0);
  const hasNeg = cashFlows.some((c) => c.amount < 0);
  if (!hasPos || !hasNeg) return null;

  const sorted = [...cashFlows].sort((a, b) => a.date.localeCompare(b.date));
  const d0 = new Date(sorted[0].date + 'T00:00:00').getTime();
  const flows = sorted.map((c) => ({
    amount: c.amount,
    years: (new Date(c.date + 'T00:00:00').getTime() - d0) / (1000 * 60 * 60 * 24 * 365),
  }));

  const npv = (r) => flows.reduce((acc, f) => acc + f.amount / Math.pow(1 + r, f.years), 0);
  const dNpv = (r) =>
    flows.reduce((acc, f) => {
      if (f.years === 0) return acc;
      return acc - (f.years * f.amount) / Math.pow(1 + r, f.years + 1);
    }, 0);

  let rate = 0.1;
  for (let i = 0; i < 40; i++) {
    const val = npv(rate);
    const deriv = dNpv(rate);
    if (Math.abs(val) < 1e-4) return rate * 100;
    if (Math.abs(deriv) < 1e-8) break;
    const next = rate - val / deriv;
    if (next <= -0.99 || next > 10 || !Number.isFinite(next)) break;
    rate = next;
  }

  // 二分法備援 (-0.95 到 5.0)
  let lo = -0.95;
  let hi = 5.0;
  let fLo = npv(lo);
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const fMid = npv(mid);
    if (Math.abs(fMid) < 1e-3) return mid * 100;
    if ((fLo > 0 && fMid > 0) || (fLo < 0 && fMid < 0)) {
      lo = mid;
      fLo = fMid;
    } else {
      hi = mid;
    }
  }
  return null;
}

export function computeAccountBalances(accounts, transactions, trades, fxRates) {
  const map = new Map();
  for (const acc of accounts) {
    map.set(acc.id, { ...acc, balance: Number(acc.openingBalance) || 0 });
  }
  for (const tx of transactions) {
    if (tx.type === 'income' && map.has(tx.accountId)) {
      map.get(tx.accountId).balance += tx.amount;
    } else if (tx.type === 'expense' && map.has(tx.accountId)) {
      map.get(tx.accountId).balance -= tx.amount;
    } else if (tx.type === 'adjust' && map.has(tx.accountId)) {
      map.get(tx.accountId).balance += tx.amount;
    } else if (tx.type === 'transfer') {
      if (map.has(tx.accountId)) map.get(tx.accountId).balance -= tx.amount;
      if (map.has(tx.toAccountId)) map.get(tx.toAccountId).balance += tx.amount;
    }
  }
  for (const tr of trades) {
    if (!tr.accountId || !map.has(tr.accountId)) continue;
    const acc = map.get(tr.accountId);
    const gross = Math.round(tr.quantity * tr.price);
    if (tr.side === 'buy') {
      acc.balance -= gross + (tr.fee || 0) + (tr.tax || 0);
    } else if (tr.side === 'sell') {
      acc.balance += gross - (tr.fee || 0) - (tr.tax || 0);
    } else if (tr.side === 'cashDividend') {
      acc.balance += gross - (tr.fee || 0) - (tr.tax || 0);
    }
  }
  return [...map.values()].map((a) => ({
    ...a,
    twdBalance: toTwdInt(a.balance, a.currency, fxRates),
  }));
}

export function computeHoldings(trades, marketPrices, costMethod = 'avg', fxRates = null) {
  const bySymbol = new Map();
  const sortedTrades = [...trades].sort((a, b) => a.date.localeCompare(b.date));

  for (const tr of sortedTrades) {
    if (!bySymbol.has(tr.symbol)) {
      bySymbol.set(tr.symbol, {
        symbol: tr.symbol,
        name: tr.name || marketPrices?.[tr.symbol]?.name || tr.symbol,
        market: tr.market || 'TW',
        shares: 0,
        totalCost: 0,
        lots: [], // 供 FIFO 使用
        realizedPnL: 0,
        dividendTotal: 0,
        investedOutflow: 0,
        trades: [],
        cashFlows: [],
      });
    }
    const h = bySymbol.get(tr.symbol);
    h.trades.push(tr);
    const fee = tr.fee || 0;
    const tax = tr.tax || 0;

    if (tr.side === 'buy') {
      const cost = Math.round(tr.quantity * tr.price) + fee + tax;
      h.shares += tr.quantity;
      h.totalCost += cost;
      h.investedOutflow += cost;
      h.lots.push({ qty: tr.quantity, unitCost: cost / tr.quantity });
      h.cashFlows.push({ amount: -cost, date: tr.date });
    } else if (tr.side === 'sell') {
      const proceeds = Math.round(tr.quantity * tr.price) - fee - tax;
      let costBasis = 0;
      if (costMethod === 'fifo') {
        let rem = tr.quantity;
        while (rem > 0 && h.lots.length > 0) {
          const lot = h.lots[0];
          const take = Math.min(rem, lot.qty);
          costBasis += take * lot.unitCost;
          lot.qty -= take;
          rem -= take;
          if (lot.qty <= 0) h.lots.shift();
        }
        costBasis = Math.round(costBasis);
      } else {
        const avg = h.shares > 0 ? h.totalCost / h.shares : 0;
        costBasis = Math.round(avg * tr.quantity);
      }
      h.shares = Math.max(0, h.shares - tr.quantity);
      h.totalCost = Math.max(0, h.totalCost - costBasis);
      h.realizedPnL += proceeds - costBasis;
      h.cashFlows.push({ amount: proceeds, date: tr.date });
    } else if (tr.side === 'cashDividend') {
      const div = Math.round(tr.quantity * tr.price) - fee - tax;
      h.dividendTotal += div;
      h.cashFlows.push({ amount: div, date: tr.date });
    } else if (tr.side === 'stockDividend') {
      h.shares += tr.quantity;
      if (tr.quantity > 0) {
        h.lots.push({ qty: tr.quantity, unitCost: 0 });
      }
    } else if (tr.side === 'split' && tr.quantity > 0) {
      // quantity 視為分割後新增股數或倍數（此處以新增股數簡化記錄）
      h.shares += tr.quantity;
    }
  }

  const today = todayStr();
  const list = [];
  const allCashFlows = [];

  for (const h of bySymbol.values()) {
    const mp = marketPrices?.[h.symbol];
    const lastTradePrice = h.trades.length ? h.trades[h.trades.length - 1].price : 0;
    const marketPrice = mp?.close ?? lastTradePrice;
    const priceDate = mp?.priceDate || (h.trades.length ? h.trades[h.trades.length - 1].date : today);
    const priceTime = mp?.priceTime || '';
    const isLive = Boolean(mp?.isLive);
    const priceSource = mp?.source || '最近交易價格（非即時報價）';
    const avgCost = h.shares > 0 ? Math.round(h.totalCost / h.shares) : 0;
    const marketValue = Math.round(h.shares * marketPrice);
    const unrealizedPnL = marketValue - h.totalCost;
    const totalPnL = unrealizedPnL + h.realizedPnL + h.dividendTotal;
    const denominator = h.totalCost > 0 ? h.totalCost : h.investedOutflow;
    const returnPct = denominator > 0 ? (totalPnL / denominator) * 100 : 0;

    const flows = [...h.cashFlows];
    if (marketValue > 0) {
      flows.push({ amount: marketValue, date: today });
    }
    const cur = h.market === 'US' ? 'USD' : 'TWD';
    for (const cf of h.cashFlows) {
      allCashFlows.push({ amount: toTwdInt(cf.amount, cur, fxRates), date: cf.date });
    }
    const xirrPct = computeXIRR(flows);

    list.push({
      ...h,
      marketPrice,
      priceDate,
      priceTime,
      isLive,
      priceSource,
      stale: isPriceStale(priceDate),
      avgCost,
      marketValue,
      unrealizedPnL,
      totalPnL,
      marketValueTwd: toTwdInt(marketValue, cur, fxRates),
      totalCostTwd: toTwdInt(h.totalCost, cur, fxRates),
      unrealizedPnLTwd: toTwdInt(unrealizedPnL, cur, fxRates),
      realizedPnLTwd: toTwdInt(h.realizedPnL, cur, fxRates),
      dividendTotalTwd: toTwdInt(h.dividendTotal, cur, fxRates),
      investedOutflowTwd: toTwdInt(h.investedOutflow, cur, fxRates),
      returnPct,
      xirrPct,
    });
  }

  const totalMarketValue = list.reduce((s, x) => s + x.marketValueTwd, 0);
  const totalCost = list.reduce((s, x) => s + x.totalCostTwd, 0);
  const totalUnrealizedPnL = list.reduce((s, x) => s + x.unrealizedPnLTwd, 0);
  const totalRealizedPnL = list.reduce((s, x) => s + x.realizedPnLTwd, 0);
  const totalDividend = list.reduce((s, x) => s + x.dividendTotalTwd, 0);
  const totalInvested = list.reduce((s, x) => s + x.investedOutflowTwd, 0);
  const grandTotalPnL = totalUnrealizedPnL + totalRealizedPnL + totalDividend;
  const totalReturnPct = (totalCost > 0 ? totalCost : totalInvested) > 0
    ? (grandTotalPnL / (totalCost > 0 ? totalCost : totalInvested)) * 100
    : 0;

  if (totalMarketValue > 0) {
    allCashFlows.push({ amount: totalMarketValue, date: today });
  }
  const portfolioXirrPct = computeXIRR(allCashFlows);

  return {
    holdings: list,
    summary: {
      totalMarketValue,
      totalCost,
      totalUnrealizedPnL,
      totalRealizedPnL,
      totalDividend,
      grandTotalPnL,
      totalReturnPct,
      portfolioXirrPct,
    },
  };
}

export function computeMonthlySummary(transactions, yyyymm) {
  const monthTxs = transactions.filter((t) => t.date && t.date.startsWith(yyyymm));
  let income = 0;
  let expense = 0;
  const byCategory = {};

  for (const t of monthTxs) {
    if (t.type === 'income') {
      income += t.amount;
    } else if (t.type === 'expense') {
      expense += t.amount;
      byCategory[t.categoryId] = (byCategory[t.categoryId] || 0) + t.amount;
    }
    // transfer 與 adjust 嚴格不計入一般收支
  }

  const net = income - expense;
  const savingsRate = income > 0 ? (net / income) * 100 : 0;
  return { income, expense, net, savingsRate, byCategory, transactions: monthTxs };
}

export function computeOverview(d) {
  const accountBalances = computeAccountBalances(d.accounts, d.transactions, d.trades, d.fxRates);
  const { holdings, summary: stockSummary } = computeHoldings(
    d.trades,
    d.marketPrices,
    d.profile?.settings?.costMethod || 'avg',
    d.fxRates
  );

  let cashTotal = 0;
  let liabilities = 0;
  for (const acc of accountBalances) {
    if (!acc.includeInNetWorth || acc.archived) continue;
    if (acc.type === 'credit' || acc.type === 'loan') {
      if (acc.twdBalance < 0) liabilities += Math.abs(acc.twdBalance);
      else cashTotal += acc.twdBalance;
    } else {
      cashTotal += acc.twdBalance;
    }
  }

  const otherAssetsTotal = (d.assets || []).reduce(
    (s, a) => s + toTwdInt(a.value, a.currency, d.fxRates),
    0
  );

  const totalAssets = cashTotal + stockSummary.totalMarketValue + otherAssetsTotal;
  const netWorth = totalAssets - liabilities;

  // 較上月變化
  const curMonth = monthStr(0);
  const prevMonth = monthStr(-1);
  const prevSnaps = (d.snapshots || []).filter((s) => s.date && s.date.startsWith(prevMonth));
  const prevNetWorth = prevSnaps.length ? prevSnaps[prevSnaps.length - 1].netWorth : netWorth;
  const momChange = netWorth - prevNetWorth;
  const momPct = prevNetWorth > 0 ? (momChange / prevNetWorth) * 100 : 0;

  return {
    accountBalances,
    holdings,
    stockSummary,
    cashTotal,
    otherAssetsTotal,
    liabilities,
    totalAssets,
    netWorth,
    prevNetWorth,
    momChange,
    momPct,
    curMonthSummary: computeMonthlySummary(d.transactions, curMonth),
    prevMonthSummary: computeMonthlySummary(d.transactions, prevMonth),
  };
}

// ============================================================================
// 4. 資料儲存層（Demo localStorage vs Firebase Firestore）
// ============================================================================
function ensureDefaultCategories(categories) {
  const list = Array.isArray(categories) ? [...categories] : [];
  const existingIds = new Set(list.map((c) => c.id));
  const added = [];
  for (const def of DEFAULT_CATEGORIES) {
    if (!existingIds.has(def.id)) {
      const copy = { ...def };
      list.push(copy);
      added.push(copy);
    }
  }
  return { list, added };
}

function loadDemoData() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.accounts)) {
        const { list, added } = ensureDefaultCategories(parsed.categories);
        parsed.categories = list;
        if (added.length) localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(parsed));
        return parsed;
      }
    }
  } catch {
    // 忽略毀損資料並重建
  }
  const seeded = createSeedDemoData();
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveDemoData() {
  if (state.mode !== 'demo') return;
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state.data));
}

function applyUiPreferences() {
  const settings = state.data?.profile?.settings || {};
  document.body.classList.toggle('tw-stock', settings.twStockColor !== false);
  document.body.classList.toggle('dark-theme', settings.theme === 'dark');
}

function recordTodaySnapshot() {
  const ov = computeOverview(state.data);
  const today = todayStr();
  const snap = {
    date: today,
    netWorth: ov.netWorth,
    assets: ov.totalAssets,
    liabilities: ov.liabilities,
    byClass: {
      cash: ov.cashTotal,
      stock: ov.stockSummary.totalMarketValue,
      other: ov.otherAssetsTotal,
    },
  };
  const idx = state.data.snapshots.findIndex((s) => s.date === today);
  if (idx >= 0) state.data.snapshots[idx] = snap;
  else state.data.snapshots.push(snap);
  state.data.snapshots.sort((a, b) => a.date.localeCompare(b.date));
  if (state.mode === 'demo') saveDemoData();
  else syncDocToFirestore('snapshots', today, snap);
}

async function initFirebase() {
  try {
    const [appMod, authMod, fsMod] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js'),
    ]);
    const app = appMod.initializeApp(firebaseConfig);
    const auth = authMod.getAuth(app);
    const db = fsMod.initializeFirestore(app, {
      localCache: fsMod.persistentLocalCache({ tabManager: fsMod.persistentMultipleTabManager() }),
    });
    state.fb = { app, auth, db, authMod, fsMod };

    authMod.onAuthStateChanged(auth, async (user) => {
      if (user) {
        state.user = user;
        state.mode = 'firebase';
        await loadUserDataFromFirestore(user);
      } else {
        state.user = null;
        state.mode = 'demo';
        state.data = loadDemoData();
      }
      updateAuthUI();
      applyUiPreferences();
      renderCurrentRoute();
    });
  } catch (err) {
    console.warn('Firebase SDK 無法載入或離線，維持測試資料模式：', err);
    state.mode = 'demo';
    state.data = loadDemoData();
    updateAuthUI();
    applyUiPreferences();
    renderCurrentRoute();
  }
}

async function loadUserDataFromFirestore(user) {
  const { db, fsMod } = state.fb;
  const userRef = fsMod.doc(db, 'users', user.uid);
  const userSnap = await fsMod.getDoc(userRef);

  const fresh = createSeedDemoData();
  if (!userSnap.exists()) {
    // 首次登入建立預設正式空白結構（不含測試交易，確保測試與正式資料區隔）
    const profile = {
      displayName: user.displayName || user.email || '正式使用者',
      baseCurrency: 'TWD',
      onboardingDismissed: false,
      createdAt: fsMod.serverTimestamp(),
      lastActiveAt: fsMod.serverTimestamp(),
      settings: fresh.profile.settings,
    };
    await fsMod.setDoc(userRef, profile);
    const defaultAccounts = [
      { id: 'acc-cash', name: '現金', institution: '現金', type: 'cash', currency: 'TWD', openingBalance: 0, horizon: 'short', includeInNetWorth: true, archived: false },
      { id: 'acc-bank', name: '主要銀行帳戶', institution: '銀行', type: 'bank', currency: 'TWD', openingBalance: 0, horizon: 'short', includeInNetWorth: true, archived: false },
    ];
    for (const acc of defaultAccounts) {
      await fsMod.setDoc(fsMod.doc(db, 'users', user.uid, 'accounts', acc.id), acc);
    }
    for (const cat of DEFAULT_CATEGORIES) {
      await fsMod.setDoc(fsMod.doc(db, 'users', user.uid, 'categories', cat.id), cat);
    }
  } else {
    await fsMod.setDoc(userRef, { lastActiveAt: fsMod.serverTimestamp() }, { merge: true });
  }

  const loadCol = async (colName) => {
    const snap = await fsMod.getDocs(fsMod.collection(db, 'users', user.uid, colName));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  };

  const [accounts, categories, transactions, trades, assets, budgetsList, goals, snapshots, recurring, fxTrades] =
    await Promise.all([
      loadCol('accounts'),
      loadCol('categories'),
      loadCol('transactions'),
      loadCol('trades'),
      loadCol('assets'),
      loadCol('budgets'),
      loadCol('goals'),
      loadCol('snapshots'),
      loadCol('recurring'),
      loadCol('fxTrades'),
    ]);

  const allocSnap = await fsMod.getDoc(fsMod.doc(db, 'users', user.uid, 'allocationTargets', 'default'));
  const budgets = {};
  for (const b of budgetsList) budgets[b.id] = b;

  const { list: mergedCategories, added: addedCategories } = categories.length
    ? ensureDefaultCategories(categories)
    : { list: structuredClone(DEFAULT_CATEGORIES), added: [] };
  for (const cat of addedCategories) {
    try {
      await fsMod.setDoc(fsMod.doc(db, 'users', user.uid, 'categories', cat.id), cat);
    } catch (err) {
      console.warn('同步新增預設類別失敗：', err);
    }
  }

  state.data = {
    profile: userSnap.exists() ? userSnap.data() : { displayName: user.displayName || '使用者', baseCurrency: 'TWD', settings: fresh.profile.settings },
    accounts,
    categories: mergedCategories,
    transactions,
    trades,
    assets,
    marketPrices: fresh.marketPrices,
    fxRates: fresh.fxRates,
    allocationTargets: allocSnap.exists() ? allocSnap.data() : fresh.allocationTargets,
    budgets,
    goals,
    snapshots,
    recurring,
    fxTrades: fxTrades || [],
  };
}

async function syncDocToFirestore(colName, docId, payload) {
  if (state.mode !== 'firebase' || !state.fb || !state.user) return;
  const { db, fsMod } = state.fb;
  try {
    await fsMod.setDoc(fsMod.doc(db, 'users', state.user.uid, colName, docId), payload, { merge: true });
  } catch (err) {
    showToast(`雲端同步暫存中（${err.message}）`, 'warn');
  }
}

async function deleteDocFromFirestore(colName, docId) {
  if (state.mode !== 'firebase' || !state.fb || !state.user) return;
  const { db, fsMod } = state.fb;
  try {
    await fsMod.deleteDoc(fsMod.doc(db, 'users', state.user.uid, colName, docId));
  } catch (err) {
    showToast(`刪除同步失敗：${err.message}`, 'error');
  }
}

async function signInWithGoogle() {
  if (!state.fb) {
    showToast('目前無法連線 Firebase，請確認網路連線。', 'error');
    return;
  }
  const { auth, authMod } = state.fb;
  try {
    const provider = new authMod.GoogleAuthProvider();
    await authMod.signInWithPopup(auth, provider);
    showToast('已使用 Google 帳號登入正式模式');
    navigate('#/');
  } catch (err) {
    showToast(`登入失敗：${err.message}`, 'error');
  }
}

async function signOutUser() {
  if (!state.fb || !state.user) return;
  await state.fb.authMod.signOut(state.fb.auth);
  showToast('已登出，切換回測試資料模式');
  navigate('#/login');
}

// ============================================================================
// 5. UI 輔助（Toast、Modal、導覽列、網路狀態）
// ============================================================================
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

function openDetailModal(title, htmlContent) {
  document.getElementById('detail-modal-title').textContent = title;
  document.getElementById('detail-modal-body').innerHTML = htmlContent;
  document.getElementById('detail-modal').classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function updateAuthUI() {
  const banner = document.getElementById('test-mode-banner');
  const sidebarPill = document.getElementById('auth-status-sidebar');
  const headerBtn = document.getElementById('btn-header-auth');

  if (state.mode === 'firebase' && state.user) {
    banner.classList.add('hidden');
    const name = state.user.displayName || state.user.email || '正式帳號';
    sidebarPill.textContent = `正式模式：${name}`;
    headerBtn.textContent = '登出';
  } else {
    banner.classList.remove('hidden');
    sidebarPill.textContent = '未登入（測試資料模式）';
    headerBtn.textContent = 'Google 登入';
  }
}

function updateNetworkBadge() {
  const badge = document.getElementById('network-badge');
  if (navigator.onLine) {
    badge.textContent = '線上同步';
    badge.className = 'status-badge online';
  } else {
    badge.textContent = '離線記帳中';
    badge.className = 'status-badge offline';
  }
}

function renderChart(containerId, option) {
  const dom = document.getElementById(containerId);
  if (!dom) return;
  if (typeof window.echarts === 'undefined') {
    dom.innerHTML = '<div class="alert-box">圖表元件載入中或離線無法載入 CDN，下方數據仍可完整檢視。</div>';
    return;
  }
  if (state.charts[containerId]) {
    state.charts[containerId].dispose();
  }
  const chart = window.echarts.init(dom);
  chart.setOption(option);
  state.charts[containerId] = chart;
}

// ============================================================================
// 6. 快速記帳（所有頁面常駐「＋」按鈕，最多 3 次點擊完成）
// ============================================================================
let quickAddType = 'expense';

function openQuickAdd(presetType = 'expense') {
  quickAddType = presetType;
  const modal = document.getElementById('quick-add-modal');
  const form = document.getElementById('quick-add-form');
  form.reset();
  document.getElementById('qa-error').classList.add('hidden');
  document.getElementById('qa-date').value = todayStr();

  // 設定類型按鈕
  modal.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.txType === quickAddType);
  });

  populateQuickAddSelects();
  modal.classList.remove('hidden');
  setTimeout(() => document.getElementById('qa-amount').focus(), 40);
}

function populateQuickAddSelects() {
  const catGroup = document.getElementById('qa-category-group');
  const toAccGroup = document.getElementById('qa-to-account-group');
  const catSel = document.getElementById('qa-category');
  const accSel = document.getElementById('qa-account');
  const toAccSel = document.getElementById('qa-to-account');

  const activeAccounts = state.data.accounts.filter((a) => !a.archived);
  accSel.innerHTML = activeAccounts.map((a) => `<option value="${a.id}">${escapeHtml(a.name)}</option>`).join('');
  toAccSel.innerHTML = activeAccounts.map((a) => `<option value="${a.id}">${escapeHtml(a.name)}</option>`).join('');
  if (activeAccounts.length > 1) toAccSel.selectedIndex = 1;

  if (quickAddType === 'transfer') {
    catGroup.classList.add('hidden');
    toAccGroup.classList.remove('hidden');
  } else {
    catGroup.classList.remove('hidden');
    toAccGroup.classList.add('hidden');
    const cats = state.data.categories.filter((c) => !c.archived && c.kind === quickAddType);
    catSel.innerHTML = cats.map((c) => `<option value="${c.id}">${c.icon || ''} ${escapeHtml(c.name)}</option>`).join('');
  }
}

function checkBudgetThresholdAfterExpense(yyyymm, categoryId) {
  const budget = state.data.budgets?.[yyyymm];
  if (!budget) return;
  const summary = computeMonthlySummary(state.data.transactions, yyyymm);
  if (budget.total > 0) {
    const ratio = (summary.expense / budget.total) * 100;
    if (ratio >= 100) {
      showToast(`提醒：本月總支出已達預算 ${ratio.toFixed(0)}%（超出或達上限）`, 'error');
    } else if (ratio >= 80) {
      showToast(`提醒：本月總支出已達預算 ${ratio.toFixed(0)}%`, 'warn');
    }
  }
  const catBudget = budget.byCategory?.[categoryId];
  if (catBudget > 0) {
    const catSpent = summary.byCategory[categoryId] || 0;
    const catRatio = (catSpent / catBudget) * 100;
    if (catRatio >= 80) {
      const catName = state.data.categories.find((c) => c.id === categoryId)?.name || '該類別';
      showToast(`「${catName}」預算已使用 ${catRatio.toFixed(0)}%`, catRatio >= 100 ? 'error' : 'warn');
    }
  }
}

async function handleQuickAddSubmit(e) {
  e.preventDefault();
  const errEl = document.getElementById('qa-error');
  const amtRes = parseIntAmount(document.getElementById('qa-amount').value, false);
  if (!amtRes.ok) {
    errEl.textContent = amtRes.error;
    errEl.classList.remove('hidden');
    return;
  }

  const accountId = document.getElementById('qa-account').value;
  const toAccountId = document.getElementById('qa-to-account').value;
  const categoryId = document.getElementById('qa-category').value;
  const date = document.getElementById('qa-date').value || todayStr();
  const note = document.getElementById('qa-note').value.trim();
  const tagsRaw = document.getElementById('qa-tags').value.trim();

  if (quickAddType === 'transfer' && accountId === toAccountId) {
    errEl.textContent = '轉出與轉入帳戶不可相同。';
    errEl.classList.remove('hidden');
    return;
  }
  if (quickAddType !== 'transfer' && !categoryId) {
    errEl.textContent = '請選擇類別。';
    errEl.classList.remove('hidden');
    return;
  }

  const tx = {
    id: `tx-${Date.now()}`,
    type: quickAddType,
    amount: amtRes.value,
    currency: 'TWD',
    accountId,
    toAccountId: quickAddType === 'transfer' ? toAccountId : '',
    categoryId: quickAddType === 'transfer' ? '' : categoryId,
    date,
    note,
    tags: tagsRaw ? tagsRaw.split(',').map((s) => s.trim()).filter(Boolean) : [],
    createdAt: new Date().toISOString(),
  };

  state.data.transactions.unshift(tx);
  if (state.mode === 'demo') saveDemoData();
  else await syncDocToFirestore('transactions', tx.id, tx);

  recordTodaySnapshot();
  closeModal('quick-add-modal');
  showToast('已儲存紀錄，首頁與明細已同步更新');
  if (tx.type === 'expense') {
    checkBudgetThresholdAfterExpense(tx.date.slice(0, 7), tx.categoryId);
  }
  renderCurrentRoute();
}

// ============================================================================
// 7. 各頁面視圖渲染
// ============================================================================

function getCategoryName(id) {
  const c = state.data.categories.find((x) => x.id === id);
  return c ? `${c.icon || ''} ${c.name}` : '未分類';
}

function getAccountName(id) {
  return state.data.accounts.find((x) => x.id === id)?.name || '未知帳戶';
}

function renderLoginView() {
  return `
    <div class="card" style="max-width:520px;margin:24px auto;">
      <div class="card-header">
        <h2 class="card-title">登入與資料隱私說明</h2>
      </div>
      <p>本系統為個人專屬資產管理工具，無廣告、無第三方追蹤，亦不會索取您的銀行或券商密碼。</p>
      <div class="alert-box alert-info">
        <strong>個資蒐集告知（依個人資料保護法）：</strong><br/>
        Google 登入僅用於識別您的個人資料空間（<code>users/{uid}</code>），只有您本人可讀寫自己的帳務與持股資料；您可隨時匯出 JSON/CSV 或一鍵刪除帳號與全部資料。
      </div>
      <div class="alert-box alert-warn">
        <strong>防詐騙聲明：</strong>本站不提供代操、入金或下單服務，亦不會主動聯繫您要求匯款。
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px;">
        <button type="button" id="btn-login-google" class="btn btn-primary">使用 Google 帳號登入（正式資料）</button>
        <button type="button" id="btn-enter-demo" class="btn btn-secondary">進入測試資料模式（本機範例資料）</button>
      </div>
    </div>
  `;
}

function renderHomeView() {
  const ov = computeOverview(state.data);
  const curMonth = monthStr(0);
  const budget = state.data.budgets?.[curMonth];
  const budgetTotal = budget?.total || 0;
  const budgetPct = budgetTotal > 0 ? Math.min(100, (ov.curMonthSummary.expense / budgetTotal) * 100) : 0;

  // 目標進度（預設：明年 6 月成長 10%／至少存到 40 萬）
  const primaryGoal = state.data.goals?.[0];
  const goalPct = primaryGoal && primaryGoal.targetAmount > 0
    ? Math.min(100, Math.round((ov.netWorth / primaryGoal.targetAmount) * 100))
    : 0;

  // 資產配置偏離提醒
  const targets = state.data.allocationTargets?.targets || { cash: 40, stock: 55, other: 5 };
  const driftThreshold = state.data.allocationTargets?.driftThreshold ?? 5;
  const actualCashPct = ov.totalAssets > 0 ? (ov.cashTotal / ov.totalAssets) * 100 : 0;
  const actualStockPct = ov.totalAssets > 0 ? (ov.stockSummary.totalMarketValue / ov.totalAssets) * 100 : 0;
  const maxDrift = Math.max(
    Math.abs(actualCashPct - (targets.cash || 0)),
    Math.abs(actualStockPct - (targets.stock || 0))
  );

  // 近期紀錄整合（收支 + 股票交易）
  const combinedRecent = [
    ...state.data.transactions.map((t) => ({
      date: t.date,
      kind: t.type === 'income' ? '收入' : t.type === 'expense' ? '支出' : t.type === 'transfer' ? '轉帳' : '調整',
      title: t.type === 'transfer' ? `${getAccountName(t.accountId)} → ${getAccountName(t.toAccountId)}` : getCategoryName(t.categoryId),
      amount: t.type === 'expense' ? -t.amount : t.amount,
      isNeutral: t.type === 'transfer' || t.type === 'adjust',
      note: t.note || '',
    })),
    ...state.data.trades.map((tr) => {
      const sideLabel = { buy: '買進', sell: '賣出', cashDividend: '現金股利', stockDividend: '股票股利', split: '分割' }[tr.side] || tr.side;
      const total = tr.side === 'buy'
        ? -(Math.round(tr.quantity * tr.price) + (tr.fee || 0) + (tr.tax || 0))
        : Math.round(tr.quantity * tr.price) - (tr.fee || 0) - (tr.tax || 0);
      return {
        date: tr.date,
        kind: `股票·${sideLabel}`,
        title: `${tr.name || tr.symbol}（${tr.symbol}）${tr.quantity} 股`,
        amount: total,
        isNeutral: false,
        note: '',
      };
    }),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8);

  const onboardingHtml = !state.data.profile?.onboardingDismissed ? `
    <div class="alert-box alert-info" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
      <div><strong>快速上手 3 步驟：</strong>① 到「我的 → 帳戶管理」確認帳戶 → ② 按右下角「＋」記第一筆 → ③ 設定資產目標配置</div>
      <button type="button" id="btn-dismiss-onboarding" class="btn btn-sm btn-secondary">知道了</button>
    </div>
  ` : '';

  const driftBanner = maxDrift >= driftThreshold ? `
    <div class="alert-box alert-warn">
      資產配置偏離目標已達 <strong>${maxDrift.toFixed(1)} 個百分點</strong>（門檻 ${driftThreshold}%），
      <a href="#/allocation">前往查看再平衡試算</a>
    </div>
  ` : '';

  return `
    ${onboardingHtml}
    ${driftBanner}

    <!-- 1. 總資產區（卡片） -->
    <section class="card" aria-label="總資產區">
      <div class="card-header">
        <div>
          <h2 class="card-title">1. 總資產區</h2>
          <span class="card-subtitle">淨資產 ＝ 資產總額 − 負債總額</span>
        </div>
        <span class="badge ${ov.momChange >= 0 ? 'badge-gain' : 'badge-loss'}">
          較上月 ${formatMoney(ov.momChange, true)}（${formatPct(ov.momPct)}）
        </span>
      </div>
      <div class="kpi-hero">${formatMoney(ov.netWorth)}</div>
      <div class="grid-3" style="margin-top:12px;">
        <div class="kpi-box">
          <div class="kpi-label">總資產（含其他）</div>
          <div class="kpi-value">${formatMoney(ov.totalAssets)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">現金與銀行存款</div>
          <div class="kpi-value">${formatMoney(ov.cashTotal)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">股票總市值</div>
          <div class="kpi-value">${formatMoney(ov.stockSummary.totalMarketValue)}</div>
        </div>
      </div>
      ${primaryGoal ? `
        <div style="margin-top:14px;">
          <div style="display:flex;justify-content:space-between;font-size:0.9rem;">
            <span>🎯 目標：${escapeHtml(primaryGoal.name)}</span>
            <strong>${formatMoney(ov.netWorth)} / ${formatMoney(primaryGoal.targetAmount)}（${goalPct}%）</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${goalPct}%"></div></div>
        </div>
      ` : ''}
    </section>

    <!-- 2. 收支摘要（表格加數字框） -->
    <section class="card" aria-label="收支摘要">
      <div class="card-header">
        <h2 class="card-title">2. 收支摘要（${curMonth}）</h2>
        <a href="#/transactions" class="btn-link">查看明細與預算</a>
      </div>
      <div class="grid-3" style="margin-bottom:10px;">
        <div class="kpi-box">
          <div class="kpi-label">本月收入</div>
          <div class="kpi-value gain">${formatMoney(ov.curMonthSummary.income, true)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">本月支出</div>
          <div class="kpi-value loss">${formatMoney(-ov.curMonthSummary.expense)}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">本月結餘</div>
          <div class="kpi-value ${ov.curMonthSummary.net >= 0 ? 'gain' : 'loss'}">${formatMoney(ov.curMonthSummary.net, true)}</div>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>項目</th><th class="num">本月</th><th class="num">上月</th></tr></thead>
          <tbody>
            <tr><td>收入</td><td class="num">${formatMoney(ov.curMonthSummary.income)}</td><td class="num">${formatMoney(ov.prevMonthSummary.income)}</td></tr>
            <tr><td>支出</td><td class="num">${formatMoney(ov.curMonthSummary.expense)}</td><td class="num">${formatMoney(ov.prevMonthSummary.expense)}</td></tr>
            <tr><td>儲蓄率</td><td class="num">${ov.curMonthSummary.savingsRate.toFixed(1)}%</td><td class="num">${ov.prevMonthSummary.savingsRate.toFixed(1)}%</td></tr>
          </tbody>
        </table>
      </div>
      ${budgetTotal > 0 ? `
        <div style="margin-top:10px;">
          <div style="display:flex;justify-content:space-between;font-size:0.88rem;">
            <span>本月預算進度</span>
            <span>${formatMoney(ov.curMonthSummary.expense)} / ${formatMoney(budgetTotal)}（${budgetPct.toFixed(0)}%）</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${budgetPct >= 100 ? 'danger' : budgetPct >= 80 ? 'warn' : ''}" style="width:${budgetPct}%"></div>
          </div>
        </div>
      ` : ''}
    </section>

    <!-- 3. 投資績效（表格） -->
    <section class="card" aria-label="投資績效">
      <div class="card-header">
        <div>
          <h2 class="card-title">3. 投資績效</h2>
          <span class="card-subtitle">由交易紀錄即時計算（非即時報價，附資料日期）</span>
        </div>
        <button type="button" id="btn-trace-portfolio" class="btn-link">展開計算公式</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>指標</th><th class="num">數值</th></tr>
          </thead>
          <tbody>
            <tr><td>股票總市值</td><td class="num"><strong>${formatMoney(ov.stockSummary.totalMarketValue)}</strong></td></tr>
            <tr><td>投資總成本</td><td class="num">${formatMoney(ov.stockSummary.totalCost)}</td></tr>
            <tr><td>未實現損益</td><td class="num ${ov.stockSummary.totalUnrealizedPnL >= 0 ? 'gain' : 'loss'}">${formatMoney(ov.stockSummary.totalUnrealizedPnL, true)}</td></tr>
            <tr><td>已實現損益</td><td class="num ${ov.stockSummary.totalRealizedPnL >= 0 ? 'gain' : 'loss'}">${formatMoney(ov.stockSummary.totalRealizedPnL, true)}</td></tr>
            <tr><td>累積股息收入</td><td class="num gain">${formatMoney(ov.stockSummary.totalDividend, true)}</td></tr>
            <tr><td>股票投資總報酬率</td><td class="num ${ov.stockSummary.totalReturnPct >= 0 ? 'gain' : 'loss'}"><strong>${formatPct(ov.stockSummary.totalReturnPct)}</strong></td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 4. 資產配置（分頁標籤＋圓餅圖） -->
    <section class="card" aria-label="資產配置">
      <div class="card-header">
        <h2 class="card-title">4. 資產配置</h2>
        <a href="#/allocation" class="btn-link">設定目標與再平衡</a>
      </div>
      <div class="tabs" role="tablist">
        <button type="button" class="tab-btn ${state.homeAllocTab === 'class' ? 'active' : ''}" data-alloc-tab="class">資產類別</button>
        <button type="button" class="tab-btn ${state.homeAllocTab === 'horizon' ? 'active' : ''}" data-alloc-tab="horizon">短／中／長期</button>
      </div>
      <div id="home-alloc-chart" class="chart-box"></div>
    </section>

    <!-- 5. 近期紀錄（表格） -->
    <section class="card" aria-label="近期紀錄">
      <div class="card-header">
        <h2 class="card-title">5. 近期紀錄</h2>
        <a href="#/transactions" class="btn-link">全部紀錄</a>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>日期</th><th>類型</th><th>項目</th><th class="num">金額</th></tr></thead>
          <tbody>
            ${combinedRecent.length ? combinedRecent.map((r) => `
              <tr>
                <td>${escapeHtml(r.date)}</td>
                <td><span class="badge badge-info">${escapeHtml(r.kind)}</span></td>
                <td>${escapeHtml(r.title)}</td>
                <td class="num ${r.isNeutral ? '' : r.amount >= 0 ? 'gain' : 'loss'}">${formatMoney(r.amount, !r.isNeutral)}</td>
              </tr>
            `).join('') : '<tr><td colspan="4">尚無紀錄，點擊右下角「＋」開始記帳。</td></tr>'}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function mountHomeCharts() {
  const ov = computeOverview(state.data);
  let pieData = [];
  if (state.homeAllocTab === 'horizon') {
    const map = { short: 0, mid: 0, long: 0 };
    for (const a of ov.accountBalances) {
      if (!a.archived && a.includeInNetWorth) map[a.horizon || 'short'] += Math.max(0, a.twdBalance);
    }
    map.long += ov.stockSummary.totalMarketValue;
    pieData = [
      { name: '短期（1年內）', value: map.short },
      { name: '中期（1-5年）', value: map.mid },
      { name: '長期（5年以上）', value: map.long },
    ].filter((x) => x.value > 0);
  } else {
    pieData = [
      { name: '現金與存款', value: Math.max(0, ov.cashTotal) },
      { name: '股票／ETF', value: Math.max(0, ov.stockSummary.totalMarketValue) },
      { name: '其他資產', value: Math.max(0, ov.otherAssetsTotal) },
    ].filter((x) => x.value > 0);
  }
  renderChart('home-alloc-chart', {
    tooltip: { trigger: 'item', formatter: '{b}: ${c} ({d}%)' },
    legend: { bottom: 0 },
    series: [{
      type: 'pie',
      radius: ['42%', '70%'],
      data: pieData,
      label: { formatter: '{b}\n{d}%' },
    }],
  });
}

function renderTransactionsView() {
  const f = state.txSearch;
  const curMonth = f.month || monthStr(0);
  const summary = computeMonthlySummary(state.data.transactions, curMonth);
  const prevSummary = computeMonthlySummary(state.data.transactions, monthStr(-1));
  const budget = state.data.budgets?.[curMonth] || { total: 0, rollover: false, byCategory: {} };

  const filtered = state.data.transactions.filter((t) => {
    if (f.month && !t.date.startsWith(f.month)) return false;
    if (f.categoryId && t.categoryId !== f.categoryId) return false;
    if (f.accountId && t.accountId !== f.accountId && t.toAccountId !== f.accountId) return false;
    if (f.minAmount !== '' && t.amount < Number(f.minAmount)) return false;
    if (f.maxAmount !== '' && t.amount > Number(f.maxAmount)) return false;
    if (f.keyword) {
      const kw = f.keyword.toLowerCase();
      const hay = `${t.note || ''} ${getCategoryName(t.categoryId)} ${getAccountName(t.accountId)}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  }).sort((a, b) => b.date.localeCompare(a.date));

  // 每日小計
  const byDay = {};
  for (const t of filtered) {
    if (!byDay[t.date]) byDay[t.date] = [];
    byDay[t.date].push(t);
  }

  let tabBody = '';
  if (state.txViewTab === 'list') {
    tabBody = `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">搜尋與篩選</h3>
          <button type="button" id="btn-clear-tx-filter" class="btn btn-sm btn-secondary">清除篩選</button>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="f-month">月份</label>
            <input type="month" id="f-month" value="${escapeHtml(f.month)}" />
          </div>
          <div class="form-group">
            <label for="f-cat">類別</label>
            <select id="f-cat">
              <option value="">全部類別</option>
              ${state.data.categories.map((c) => `<option value="${c.id}" ${f.categoryId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label for="f-min">最低金額</label>
            <input type="number" id="f-min" value="${escapeHtml(f.minAmount)}" placeholder="例如 100" />
          </div>
          <div class="form-group">
            <label for="f-max">最高金額</label>
            <input type="number" id="f-max" value="${escapeHtml(f.maxAmount)}" placeholder="例如 5000" />
          </div>
        </div>
        <div class="form-group">
          <label for="f-kw">關鍵字（備註／類別／帳戶）</label>
          <input type="text" id="f-kw" value="${escapeHtml(f.keyword)}" placeholder="搜尋..." />
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">每日與每月收支明細（共 ${filtered.length} 筆）</h3>
        </div>
        ${Object.keys(byDay).length ? Object.entries(byDay).map(([day, items]) => {
          const dayExp = items.filter((x) => x.type === 'expense').reduce((s, x) => s + x.amount, 0);
          const dayInc = items.filter((x) => x.type === 'income').reduce((s, x) => s + x.amount, 0);
          return `
            <div style="margin-bottom:14px;">
              <div style="display:flex;justify-content:space-between;background:var(--surface-alt);padding:6px 10px;border-radius:6px;font-weight:600;font-size:0.9rem;">
                <span>${day}</span>
                <span>收入 ${formatMoney(dayInc)} ｜ 支出 ${formatMoney(dayExp)}</span>
              </div>
              <div class="table-wrap">
                <table>
                  <tbody>
                    ${items.map((t) => {
                      const label = t.type === 'transfer'
                        ? `轉帳：${getAccountName(t.accountId)} → ${getAccountName(t.toAccountId)}`
                        : `${getCategoryName(t.categoryId)}（${getAccountName(t.accountId)}）`;
                      return `
                        <tr>
                          <td>
                            <div><strong>${escapeHtml(label)}</strong></div>
                            ${t.note ? `<div class="card-subtitle" style="white-space:pre-line;">${escapeHtml(t.note)}</div>` : ''}
                          </td>
                          <td class="num ${t.type === 'income' ? 'gain' : t.type === 'expense' ? 'loss' : ''}">
                            ${t.type === 'expense' ? formatMoney(-t.amount) : formatMoney(t.amount, t.type === 'income')}
                          </td>
                          <td class="num" style="white-space:nowrap;">
                            <button type="button" class="btn btn-sm btn-secondary" data-edit-tx="${t.id}">編輯</button>
                            <button type="button" class="btn btn-sm btn-danger" data-del-tx="${t.id}">刪除</button>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }).join('') : '<p>此篩選條件下尚無紀錄。</p>'}
      </div>
    `;
  } else if (state.txViewTab === 'report') {
    const catRank = Object.entries(summary.byCategory)
      .map(([cid, val]) => ({ name: getCategoryName(cid), cid, val }))
      .sort((a, b) => b.val - a.val);

    tabBody = `
      <div class="card">
        <div class="card-header"><h3 class="card-title">${curMonth} 月報與上月比較</h3></div>
        <div class="grid-3">
          <div class="kpi-box"><div class="kpi-label">本月收入</div><div class="kpi-value gain">${formatMoney(summary.income, true)}</div></div>
          <div class="kpi-box"><div class="kpi-label">本月支出</div><div class="kpi-value loss">${formatMoney(-summary.expense)}</div></div>
          <div class="kpi-box"><div class="kpi-label">與上月支出差</div><div class="kpi-value">${formatMoney(summary.expense - prevSummary.expense, true)}</div></div>
        </div>
        <h4 style="margin:14px 0 8px;">消費類別排行與佔比</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>類別</th><th class="num">金額</th><th class="num">佔比</th><th class="num">類別預算</th></tr></thead>
            <tbody>
              ${catRank.length ? catRank.map((c) => {
                const pct = summary.expense > 0 ? (c.val / summary.expense) * 100 : 0;
                const bAmt = budget.byCategory?.[c.cid] || 0;
                return `<tr><td>${escapeHtml(c.name)}</td><td class="num">${formatMoney(c.val)}</td><td class="num">${pct.toFixed(1)}%</td><td class="num">${bAmt > 0 ? formatMoney(bAmt) : '未設定'}</td></tr>`;
              }).join('') : '<tr><td colspan="4">本月尚無支出紀錄。</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">設定每月預算與消費提醒（${curMonth}）</h3></div>
        <form id="budget-form">
          <div class="form-row">
            <div class="form-group">
              <label for="b-total">每月總預算（元）</label>
              <input type="number" id="b-total" min="0" step="1" value="${budget.total || 0}" />
            </div>
            <div class="form-group">
              <label for="b-cat">指定類別預算</label>
              <select id="b-cat">
                ${state.data.categories.filter((c) => c.kind === 'expense').map((c) => `<option value="${c.id}">${escapeHtml(c.name)}（目前 ${formatMoney(budget.byCategory?.[c.id] || 0)}）</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="b-cat-amt">該類別預算金額（元）</label>
              <input type="number" id="b-cat-amt" min="0" step="1" placeholder="輸入整數金額" />
            </div>
            <div class="form-group" style="display:flex;align-items:center;gap:8px;padding-top:26px;">
              <input type="checkbox" id="b-rollover" style="width:auto;" ${budget.rollover ? 'checked' : ''} />
              <label for="b-rollover" style="margin:0;">未用完預算滾入下月</label>
            </div>
          </div>
          <button type="submit" class="btn btn-primary">儲存預算設定</button>
        </form>
      </div>
    `;
  } else if (state.txViewTab === 'recurring') {
    tabBody = `
      <div class="card">
        <div class="card-header"><h3 class="card-title">週期性收支（房租、訂閱、月票）</h3></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>項目</th><th>類別</th><th class="num">金額</th><th class="num">每月幾號</th><th class="num">操作</th></tr></thead>
            <tbody>
              ${(state.data.recurring || []).map((r) => `
                <tr>
                  <td>${escapeHtml(r.title)}</td>
                  <td>${escapeHtml(getCategoryName(r.categoryId))}</td>
                  <td class="num">${formatMoney(r.amount)}</td>
                  <td class="num">每月 ${r.dayOfMonth} 日</td>
                  <td class="num"><button type="button" class="btn btn-sm btn-primary" data-apply-rec="${r.id}">立即產生本月紀錄</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <form id="recurring-form" style="margin-top:14px;">
          <div class="form-row">
            <div class="form-group"><label for="rec-title">項目名稱</label><input type="text" id="rec-title" required placeholder="例如：房租" /></div>
            <div class="form-group"><label for="rec-amt">金額（元）</label><input type="number" id="rec-amt" min="1" step="1" required /></div>
          </div>
          <button type="submit" class="btn btn-secondary">新增週期性項目</button>
        </form>
      </div>
    `;
  } else {
    tabBody = `
      <div class="card">
        <div class="card-header"><h3 class="card-title">CSV 匯入銀行／信用卡對帳單（僅於瀏覽器解析）</h3></div>
        <p class="card-subtitle">格式範例：<code>date,type,amount,category,note</code>（如 <code>2026-12-20,expense,180,餐飲,牛肉麵</code>）。原始檔案不會上傳至伺服器。</p>
        <div class="form-group">
          <label for="csv-file">選擇 CSV 檔案</label>
          <input type="file" id="csv-file" accept=".csv,text/csv" />
        </div>
        <div id="csv-preview"></div>
      </div>
    `;
  }

  return `
    <div class="tabs">
      <button type="button" class="tab-btn ${state.txViewTab === 'list' ? 'active' : ''}" data-tx-tab="list">收支明細與搜尋</button>
      <button type="button" class="tab-btn ${state.txViewTab === 'report' ? 'active' : ''}" data-tx-tab="report">月報與預算</button>
      <button type="button" class="tab-btn ${state.txViewTab === 'recurring' ? 'active' : ''}" data-tx-tab="recurring">週期性收支</button>
      <button type="button" class="tab-btn ${state.txViewTab === 'csv' ? 'active' : ''}" data-tx-tab="csv">CSV 匯入</button>
    </div>
    ${tabBody}
  `;
}

export function formatForeignAmount(smallestInt, currency) {
  if (currency === 'JPY') {
    return `${Math.round(smallestInt).toLocaleString('zh-TW')} JPY`;
  }
  return `${(smallestInt / 100).toLocaleString('zh-TW', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`;
}

export function computeFxSummary(fxTrades, fxRates) {
  const byCur = new Map();
  const sorted = [...(fxTrades || [])].sort((a, b) => a.date.localeCompare(b.date));
  for (const fx of sorted) {
    if (!byCur.has(fx.currency)) {
      byCur.set(fx.currency, { currency: fx.currency, foreignAmount: 0, twdCost: 0 });
    }
    const item = byCur.get(fx.currency);
    if (fx.side === 'buy') {
      item.foreignAmount += fx.foreignAmount;
      item.twdCost += fx.twdAmount;
    } else {
      const ratio = item.foreignAmount > 0 ? Math.min(1, fx.foreignAmount / item.foreignAmount) : 0;
      item.foreignAmount = Math.max(0, item.foreignAmount - fx.foreignAmount);
      item.twdCost = Math.max(0, item.twdCost - Math.round(item.twdCost * ratio));
    }
  }
  const list = [];
  let totalTwdCost = 0;
  let totalTwdValue = 0;
  for (const item of byCur.values()) {
    const rateObj = fxRates?.[`${item.currency}TWD`];
    const rate = rateObj?.rate || 1;
    const divisor = item.currency === 'JPY' ? 1 : 100;
    const twdValue = Math.round((item.foreignAmount / divisor) * rate);
    const pnl = twdValue - item.twdCost;
    totalTwdCost += item.twdCost;
    totalTwdValue += twdValue;
    list.push({
      ...item,
      rate,
      rateDate: rateObj?.rateDate || todayStr(),
      twdValue,
      pnl,
    });
  }
  return { list, totalTwdCost, totalTwdValue, totalPnl: totalTwdValue - totalTwdCost };
}

async function fetchLiveQuote(symbol) {
  const cleanSym = String(symbol || '').trim().toUpperCase();
  if (!cleanSym) return { ok: false, error: '無效的股票代號' };

  // 1. 嘗試臺灣證券交易所即時報價 API (MIS)
  try {
    const misUrl = `https://mis.twse.com.tw/stock/api/getStockInfo.jsp?ex_ch=tse_${encodeURIComponent(cleanSym)}.tw|otc_${encodeURIComponent(cleanSym)}.tw&json=1&delay=0`;
    const res = await fetch(misUrl);
    if (res.ok) {
      const json = await res.json();
      const item = json?.msgArray?.[0];
      const rawPrice = item?.z && item.z !== '-' ? item.z : item?.y;
      const numPrice = Number(rawPrice);
      if (Number.isFinite(numPrice) && numPrice > 0) {
        const dStr = item.d && item.d.length === 8
          ? `${item.d.slice(0, 4)}-${item.d.slice(4, 6)}-${item.d.slice(6, 8)}`
          : todayStr();
        state.data.marketPrices[cleanSym] = {
          name: item.n || state.data.marketPrices[cleanSym]?.name || cleanSym,
          close: Math.round(numPrice),
          priceDate: dStr,
          priceTime: item.t || '',
          source: '臺灣證券交易所即時報價 API',
          isLive: true,
        };
        saveDemoData();
        return { ok: true };
      }
    }
  } catch {
    // 若瀏覽器 CORS 阻擋 MIS，嘗試 OpenAPI
  }

  // 2. 備援：臺灣證券交易所 OpenAPI 每日收盤價
  try {
    const res = await fetch('https://openapi.twse.com.tw/v1/exchangeReport/STOCK_DAY_ALL');
    if (res.ok) {
      const rows = await res.json();
      const row = Array.isArray(rows) ? rows.find((r) => r.Code === cleanSym) : null;
      const numPrice = Number(row?.ClosingPrice);
      if (Number.isFinite(numPrice) && numPrice > 0) {
        state.data.marketPrices[cleanSym] = {
          name: row.Name || state.data.marketPrices[cleanSym]?.name || cleanSym,
          close: Math.round(numPrice),
          priceDate: todayStr(),
          priceTime: '',
          source: '臺灣證券交易所 OpenAPI 收盤價',
          isLive: true,
        };
        saveDemoData();
        return { ok: true };
      }
    }
  } catch {
    // CORS 或離線
  }

  return { ok: false, error: '瀏覽器無法直接連線證交所 API（可能受 CORS 跨域限制或離線）' };
}

function renderPortfolioView() {
  const costMethod = state.data.profile?.settings?.costMethod || 'avg';
  const { holdings, summary } = computeHoldings(state.data.trades, state.data.marketPrices, costMethod, state.data.fxRates);
  const filteredHoldings = state.portfolioMarketTab === 'all'
    ? holdings
    : holdings.filter((h) => (h.market || 'TW') === state.portfolioMarketTab);
  const fxSummary = computeFxSummary(state.data.fxTrades, state.data.fxRates);
  const fxList = [...(state.data.fxTrades || [])].sort((a, b) => b.date.localeCompare(a.date));

  return `
    <section class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">股票管理中心</h2>
          <span class="card-subtitle">成本法：${costMethod === 'fifo' ? '先進先出法 (FIFO)' : '平均成本法'} ｜ 僅供紀錄管理，不提供實際下單</span>
        </div>
        <div class="chip-row">
          <button type="button" id="btn-fetch-live-all" class="btn btn-secondary btn-sm">🔄 同步即時報價</button>
          <button type="button" id="btn-open-trade-modal" class="btn btn-primary btn-sm">＋ 新增股票交易／股利</button>
        </div>
      </div>
      <div class="grid-3">
        <div class="kpi-box"><div class="kpi-label">股票總市值</div><div class="kpi-value">${formatMoney(summary.totalMarketValue)}</div></div>
        <div class="kpi-box"><div class="kpi-label">投資總成本</div><div class="kpi-value">${formatMoney(summary.totalCost)}</div></div>
        <div class="kpi-box"><div class="kpi-label">未實現損益</div><div class="kpi-value ${summary.totalUnrealizedPnL >= 0 ? 'gain' : 'loss'}">${formatMoney(summary.totalUnrealizedPnL, true)}</div></div>
        <div class="kpi-box"><div class="kpi-label">已實現損益</div><div class="kpi-value ${summary.totalRealizedPnL >= 0 ? 'gain' : 'loss'}">${formatMoney(summary.totalRealizedPnL, true)}</div></div>
        <div class="kpi-box"><div class="kpi-label">累積股息收入</div><div class="kpi-value gain">${formatMoney(summary.totalDividend, true)}</div></div>
        <div class="kpi-box">
          <div class="kpi-label">整體投資報酬率 / XIRR</div>
          <div class="kpi-value ${summary.totalReturnPct >= 0 ? 'gain' : 'loss'}">
            ${formatPct(summary.totalReturnPct)}
            <small style="font-size:0.78rem;color:var(--text-muted);">（XIRR ${summary.portfolioXirrPct !== null ? formatPct(summary.portfolioXirrPct) : '—'}）</small>
          </div>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <h3 class="card-title">持股列表卡片（點擊進入個股詳細頁）</h3>
      </div>
      <div class="tabs" role="tablist">
        <button type="button" class="tab-btn ${state.portfolioMarketTab === 'all' ? 'active' : ''}" data-market-tab="all">全部 (${holdings.length})</button>
        <button type="button" class="tab-btn ${state.portfolioMarketTab === 'TW' ? 'active' : ''}" data-market-tab="TW">台股 (${holdings.filter((x) => (x.market || 'TW') === 'TW').length})</button>
        <button type="button" class="tab-btn ${state.portfolioMarketTab === 'US' ? 'active' : ''}" data-market-tab="US">美股 (${holdings.filter((x) => x.market === 'US').length})</button>
      </div>
      ${filteredHoldings.length ? filteredHoldings.map((h) => `
        <div class="stock-card" data-open-stock="${escapeHtml(h.symbol)}">
          <div>
            <div class="stock-name">
              <span class="badge badge-info">${h.market === 'US' ? '美股' : '台股'}</span>
              ${escapeHtml(h.name)} <span class="card-subtitle">${escapeHtml(h.symbol)}</span>
            </div>
            <div class="stock-meta">
              持有 ${h.shares.toLocaleString('zh-TW')} 股 ｜ 均價 ${formatStockMoney(h.avgCost, h.market)} ｜ 參考價 ${formatStockMoney(h.marketPrice, h.market)}
              ${h.stale ? '<span class="badge badge-warn">價格可能過期</span>' : ''}
            </div>
          </div>
          <div class="stock-right">
            <div class="kpi-value ${h.returnPct >= 0 ? 'gain' : 'loss'}">${formatPct(h.returnPct)}</div>
            <div class="stock-meta">市值 ${formatStockMoney(h.marketValue, h.market)}${h.market === 'US' ? `（約 ${formatMoney(h.marketValueTwd)}）` : ''}</div>
          </div>
        </div>
      `).join('') : '<p>此分類尚無持股交易紀錄，請點擊上方「＋ 新增股票交易／股利」。</p>'}
    </section>

    <section class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">外幣購買與換匯紀錄</h3>
          <span class="card-subtitle">外幣買賣不計入一般生活收支 ｜ 參考匯率非即時報價</span>
        </div>
        <button type="button" id="btn-open-fx-modal" class="btn btn-primary btn-sm">＋ 新增購買外幣</button>
      </div>
      <div class="grid-3" style="margin-bottom:12px;">
        <div class="kpi-box"><div class="kpi-label">外幣購買總成本</div><div class="kpi-value">${formatMoney(fxSummary.totalTwdCost)}</div></div>
        <div class="kpi-box"><div class="kpi-label">外幣參考折合台幣</div><div class="kpi-value">${formatMoney(fxSummary.totalTwdValue)}</div></div>
        <div class="kpi-box"><div class="kpi-label">預估匯兌損益</div><div class="kpi-value ${fxSummary.totalPnl >= 0 ? 'gain' : 'loss'}">${formatMoney(fxSummary.totalPnl, true)}</div></div>
      </div>
      ${fxSummary.list.length ? `
        <div class="chip-row" style="margin-bottom:12px;">
          ${fxSummary.list.map((c) => `
            <span class="badge badge-info">${escapeHtml(c.currency)} 持有 ${formatForeignAmount(c.foreignAmount, c.currency)}（參考匯率 ${c.rate}，損益 ${formatMoney(c.pnl, true)}）</span>
          `).join('')}
        </div>
      ` : ''}
      <div class="table-wrap">
        <table>
          <thead><tr><th>日期</th><th>類型</th><th>幣別</th><th class="num">外幣金額</th><th class="num">匯率</th><th class="num">台幣金額</th><th>備註</th><th class="num">操作</th></tr></thead>
          <tbody>
            ${fxList.length ? fxList.map((fx) => `
              <tr>
                <td>${escapeHtml(fx.date)}</td>
                <td><span class="badge ${fx.side === 'buy' ? 'badge-info' : 'badge-warn'}">${fx.side === 'buy' ? '買入外幣' : '賣出外幣'}</span></td>
                <td>${escapeHtml(fx.currency)}</td>
                <td class="num">${formatForeignAmount(fx.foreignAmount, fx.currency)}</td>
                <td class="num">${fx.rate}</td>
                <td class="num">${formatMoney(fx.twdAmount)}</td>
                <td>${escapeHtml(fx.note || '')}</td>
                <td class="num"><button type="button" class="btn btn-sm btn-danger" data-del-fx="${fx.id}">刪除</button></td>
              </tr>
            `).join('') : '<tr><td colspan="8">尚無購買外幣紀錄，請點擊右上方「＋ 新增購買外幣」。</td></tr>'}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderStockDetailView(symbol) {
  const costMethod = state.data.profile?.settings?.costMethod || 'avg';
  const { holdings } = computeHoldings(state.data.trades, state.data.marketPrices, costMethod, state.data.fxRates);
  const h = holdings.find((x) => x.symbol === symbol);
  if (!h) {
    return `<div class="card"><p>找不到代號 ${escapeHtml(symbol)} 的持股資料。</p><a href="#/portfolio" class="btn btn-secondary">返回投資中心</a></div>`;
  }

  const buySellTrades = h.trades.filter((t) => t.side === 'buy' || t.side === 'sell').sort((a, b) => b.date.localeCompare(a.date));
  const divTrades = h.trades.filter((t) => t.side === 'cashDividend' || t.side === 'stockDividend').sort((a, b) => b.date.localeCompare(a.date));

  return `
    <div style="margin-bottom:12px;">
      <a href="#/portfolio" class="btn btn-secondary btn-sm">← 返回股票管理中心</a>
    </div>
    <section class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">${escapeHtml(h.name)}（${escapeHtml(h.symbol)}）</h2>
          <span class="card-subtitle">資料日期：${escapeHtml(h.priceDate)}${h.priceTime ? ' ' + escapeHtml(h.priceTime) : ''} ｜ 來源：${escapeHtml(h.priceSource)}</span>
        </div>
        ${h.stale
          ? '<span class="badge badge-warn">超過 1 個交易日未更新</span>'
          : h.isLive
            ? '<span class="badge badge-gain">即時報價</span>'
            : '<span class="badge badge-info">非即時報價</span>'}
      </div>

      <div class="grid-3">
        <div class="kpi-box"><div class="kpi-label">最近更新股價</div><div class="kpi-value">${formatStockMoney(h.marketPrice, h.market)}</div></div>
        <div class="kpi-box"><div class="kpi-label">平均持有成本</div><div class="kpi-value">${formatStockMoney(h.avgCost, h.market)}</div></div>
        <div class="kpi-box"><div class="kpi-label">持有股數</div><div class="kpi-value">${h.shares.toLocaleString('zh-TW')} 股</div></div>
        <div class="kpi-box"><div class="kpi-label">目前市值</div><div class="kpi-value">${formatStockMoney(h.marketValue, h.market)}${h.market === 'US' ? ` <small class="card-subtitle">(${formatMoney(h.marketValueTwd)})</small>` : ''}</div></div>
        <div class="kpi-box"><div class="kpi-label">未實現損益</div><div class="kpi-value ${h.unrealizedPnL >= 0 ? 'gain' : 'loss'}">${formatStockMoney(h.unrealizedPnL, h.market, true)}</div></div>
        <div class="kpi-box"><div class="kpi-label">總報酬率 / XIRR</div><div class="kpi-value ${h.returnPct >= 0 ? 'gain' : 'loss'}">${formatPct(h.returnPct)} / ${h.xirrPct !== null ? formatPct(h.xirrPct) : '—'}</div></div>
      </div>

      <form id="update-price-form" style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;">
        <div class="form-group" style="margin:0;flex:1;min-width:160px;">
          <label for="manual-price">手動輸入／模擬收盤價（${h.market === 'US' ? 'USD 美元' : 'TWD 元'}）</label>
          <input type="number" id="manual-price" min="${h.market === 'US' ? '0.01' : '1'}" step="${h.market === 'US' ? '0.01' : '1'}" value="${h.market === 'US' ? (h.marketPrice / 100).toFixed(2) : h.marketPrice}" required />
        </div>
        <button type="submit" class="btn btn-primary">手動更新</button>
        <button type="button" id="btn-fetch-live-single" data-symbol="${escapeHtml(h.symbol)}" class="btn btn-secondary">🔄 取得即時報價</button>
      </form>
    </section>

    <section class="card">
      <h3 class="card-title">買進、賣出交易歷史</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>日期</th><th>類型</th><th class="num">股數</th><th class="num">單價</th><th class="num">手續費/稅</th><th class="num">操作</th></tr></thead>
          <tbody>
            ${buySellTrades.length ? buySellTrades.map((t) => `
              <tr>
                <td>${t.date}</td>
                <td>${t.side === 'buy' ? '買進' : '賣出'}</td>
                <td class="num">${t.quantity}</td>
                <td class="num">${formatStockMoney(t.price, h.market)}</td>
                <td class="num">${formatStockMoney((t.fee || 0) + (t.tax || 0), h.market)}</td>
                <td class="num"><button type="button" class="btn btn-sm btn-danger" data-del-trade="${t.id}">刪除</button></td>
              </tr>
            `).join('') : '<tr><td colspan="6">無買賣紀錄。</td></tr>'}
          </tbody>
        </table>
      </div>
    </section>

    <section class="card">
      <h3 class="card-title">股息及配息紀錄</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>日期</th><th>類型</th><th class="num">股數</th><th class="num">每股股利／金額</th></tr></thead>
          <tbody>
            ${divTrades.length ? divTrades.map((t) => `
              <tr>
                <td>${t.date}</td>
                <td>${t.side === 'cashDividend' ? '現金股利' : '股票股利'}</td>
                <td class="num">${t.quantity}</td>
                <td class="num">${t.side === 'cashDividend' ? formatMoney(Math.round(t.quantity * t.price)) : `${t.quantity} 股`}</td>
              </tr>
            `).join('') : '<tr><td colspan="4">尚無配息紀錄。</td></tr>'}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderInsightsView() {
  const ov = computeOverview(state.data);
  const months = [monthStr(-2), monthStr(-1), monthStr(0)];
  const monthlyStats = months.map((m) => ({ m, ...computeMonthlySummary(state.data.transactions, m) }));

  // 風險指標
  const avgExpense = monthlyStats.reduce((s, x) => s + x.expense, 0) / Math.max(1, monthlyStats.length);
  const emergencyMonths = avgExpense > 0 ? ov.cashTotal / avgExpense : 0;
  const concThreshold = state.data.profile?.settings?.concentrationThreshold || 20;
  const concentrated = ov.holdings.filter((h) => ov.stockSummary.totalMarketValue > 0 && (h.marketValue / ov.stockSummary.totalMarketValue) * 100 > concThreshold);

  const snaps = state.data.snapshots || [];
  let maxDrawdown = 0;
  let peak = 0;
  for (const s of snaps) {
    if (s.netWorth > peak) peak = s.netWorth;
    if (peak > 0) {
      const dd = ((peak - s.netWorth) / peak) * 100;
      if (dd > maxDrawdown) maxDrawdown = dd;
    }
  }

  let body = '';
  if (state.insightsTab === 'finance') {
    body = `
      <div class="card">
        <h3 class="card-title">每月收入與支出趨勢 &amp; 儲蓄率</h3>
        <div id="chart-income-expense" class="chart-box"></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>月份</th><th class="num">收入</th><th class="num">支出</th><th class="num">結餘</th><th class="num">儲蓄率</th></tr></thead>
            <tbody>
              ${monthlyStats.map((x) => `
                <tr><td>${x.m}</td><td class="num">${formatMoney(x.income)}</td><td class="num">${formatMoney(x.expense)}</td><td class="num">${formatMoney(x.net, true)}</td><td class="num">${x.savingsRate.toFixed(1)}%</td></tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div class="card">
        <h3 class="card-title">本月消費類別圓餅圖</h3>
        <div id="chart-expense-pie" class="chart-box"></div>
      </div>
    `;
  } else if (state.insightsTab === 'stock') {
    body = `
      <div class="card">
        <h3 class="card-title">個股獲利排行與報酬率</h3>
        <div id="chart-stock-rank" class="chart-box"></div>
      </div>
      <div class="card">
        <h3 class="card-title">投資組合配置比例與股息統計</h3>
        <div id="chart-stock-alloc" class="chart-box"></div>
        <p class="card-subtitle">累積股息收入：<strong>${formatMoney(ov.stockSummary.totalDividend)}</strong></p>
      </div>
    `;
  } else {
    body = `
      <div class="card">
        <h3 class="card-title">總資產成長曲線（現金＋股票＋其他資產）</h3>
        <div id="chart-networth-curve" class="chart-box"></div>
      </div>
      <div class="card">
        <h3 class="card-title">投資風險與安全指標</h3>
        <div class="grid-3">
          <div class="kpi-box"><div class="kpi-label">最大回撤 (Max Drawdown)</div><div class="kpi-value">${maxDrawdown.toFixed(2)}%</div></div>
          <div class="kpi-box"><div class="kpi-label">緊急預備金月數</div><div class="kpi-value">${emergencyMonths.toFixed(1)} 個月</div></div>
          <div class="kpi-box"><div class="kpi-label">單一持股集中度警示（>${concThreshold}%）</div><div class="kpi-value">${concentrated.length} 檔</div></div>
        </div>
        ${concentrated.length ? `
          <div class="alert-box alert-warn" style="margin-top:12px;">
            集中度超過 ${concThreshold}%：${concentrated.map((h) => `${h.name} (${((h.marketValue / ov.stockSummary.totalMarketValue) * 100).toFixed(1)}%)`).join('、')}
          </div>
        ` : ''}
      </div>
    `;
  }

  return `
    <div class="tabs">
      <button type="button" class="tab-btn ${state.insightsTab === 'finance' ? 'active' : ''}" data-ins-tab="finance">日常財務分析</button>
      <button type="button" class="tab-btn ${state.insightsTab === 'stock' ? 'active' : ''}" data-ins-tab="stock">股票投資分析</button>
      <button type="button" class="tab-btn ${state.insightsTab === 'wealth' ? 'active' : ''}" data-ins-tab="wealth">總資產與風險</button>
    </div>
    ${body}
  `;
}

function mountInsightsCharts() {
  const ov = computeOverview(state.data);
  const months = [monthStr(-2), monthStr(-1), monthStr(0)];
  const monthlyStats = months.map((m) => ({ m, ...computeMonthlySummary(state.data.transactions, m) }));

  if (state.insightsTab === 'finance') {
    renderChart('chart-income-expense', {
      tooltip: { trigger: 'axis' },
      legend: { data: ['收入', '支出'] },
      xAxis: { type: 'category', data: months },
      yAxis: { type: 'value' },
      series: [
        { name: '收入', type: 'bar', data: monthlyStats.map((x) => x.income), itemStyle: { color: '#2196F3' } },
        { name: '支出', type: 'bar', data: monthlyStats.map((x) => x.expense), itemStyle: { color: '#F59E0B' } },
      ],
    });
    const curByCat = Object.entries(ov.curMonthSummary.byCategory).map(([cid, val]) => ({
      name: getCategoryName(cid),
      value: val,
    }));
    renderChart('chart-expense-pie', {
      tooltip: { trigger: 'item', formatter: '{b}: ${c} ({d}%)' },
      series: [{ type: 'pie', radius: '65%', data: curByCat.length ? curByCat : [{ name: '本月無支出', value: 0 }] }],
    });
  } else if (state.insightsTab === 'stock') {
    const sorted = [...ov.holdings].sort((a, b) => b.totalPnL - a.totalPnL);
    renderChart('chart-stock-rank', {
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: sorted.map((h) => h.name) },
      yAxis: { type: 'value' },
      series: [{ name: '總損益', type: 'bar', data: sorted.map((h) => h.totalPnL), itemStyle: { color: '#2196F3' } }],
    });
    renderChart('chart-stock-alloc', {
      tooltip: { trigger: 'item', formatter: '{b}: ${c} ({d}%)' },
      series: [{ type: 'pie', radius: ['40%', '68%'], data: ov.holdings.map((h) => ({ name: h.name, value: h.marketValue })) }],
    });
  } else {
    const snaps = state.data.snapshots || [];
    renderChart('chart-networth-curve', {
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: snaps.map((s) => s.date) },
      yAxis: { type: 'value' },
      series: [{ name: '淨資產', type: 'line', smooth: true, data: snaps.map((s) => s.netWorth), itemStyle: { color: '#2196F3' }, areaStyle: { opacity: 0.15 } }],
    });
  }
}

function renderAccountsView() {
  const ov = computeOverview(state.data);
  return `
    <div style="margin-bottom:12px;"><a href="#/settings" class="btn btn-secondary btn-sm">← 返回我的／設定</a></div>
    <section class="card">
      <div class="card-header"><h2 class="card-title">帳戶管理（共 ${ov.accountBalances.length} 個）</h2></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>名稱</th><th>機構 / 類型</th><th>用途</th><th class="num">餘額（換算 TWD）</th><th class="num">操作</th></tr></thead>
          <tbody>
            ${ov.accountBalances.map((a) => `
              <tr>
                <td><strong>${escapeHtml(a.name)}</strong></td>
                <td>${escapeHtml(a.institution || '')} / ${escapeHtml(a.type)}</td>
                <td>${a.horizon === 'long' ? '長期' : a.horizon === 'mid' ? '中期' : '短期'}</td>
                <td class="num">${formatMoney(a.twdBalance)}</td>
                <td class="num">
                  <button type="button" class="btn btn-sm btn-secondary" data-adjust-acc="${a.id}">餘額調整</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <form id="add-account-form" style="margin-top:14px;">
        <h3 style="margin:0 0 8px;font-size:1rem;">新增帳戶</h3>
        <div class="form-row">
          <div class="form-group"><label for="acc-name">帳戶名稱</label><input type="text" id="acc-name" required placeholder="例如：台新 Richart" /></div>
          <div class="form-group"><label for="acc-inst">機構</label><input type="text" id="acc-inst" placeholder="例如：台新銀行" /></div>
          <div class="form-group">
            <label for="acc-type">類型</label>
            <select id="acc-type">
              <option value="bank">活存／銀行</option>
              <option value="cash">現金</option>
              <option value="broker">證券戶</option>
              <option value="fx">外幣存款</option>
              <option value="credit">信用卡</option>
            </select>
          </div>
          <div class="form-group"><label for="acc-open">期初餘額（TWD 元）</label><input type="number" id="acc-open" value="0" step="1" required /></div>
        </div>
        <button type="submit" class="btn btn-primary">新增帳戶</button>
      </form>
    </section>
  `;
}

function renderAllocationView() {
  const ov = computeOverview(state.data);
  const t = state.data.allocationTargets?.targets || { cash: 40, stock: 55, other: 5 };
  const rows = [
    { key: 'cash', label: '現金與存款', actual: ov.cashTotal, targetPct: t.cash || 0 },
    { key: 'stock', label: '股票／ETF', actual: ov.stockSummary.totalMarketValue, targetPct: t.stock || 0 },
    { key: 'other', label: '其他資產', actual: ov.otherAssetsTotal, targetPct: t.other || 0 },
  ];

  return `
    <div style="margin-bottom:12px;"><a href="#/" class="btn btn-secondary btn-sm">← 返回首頁</a></div>
    <section class="card">
      <div class="card-header">
        <h2 class="card-title">資產配置與再平衡試算</h2>
        <span class="card-subtitle">只計算金額，不推薦任何個股標的</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>類別</th><th class="num">目前金額</th><th class="num">實際比例</th><th class="num">目標比例</th><th class="num">偏離</th><th class="num">再平衡建議金額</th></tr></thead>
          <tbody>
            ${rows.map((r) => {
              const actualPct = ov.totalAssets > 0 ? (r.actual / ov.totalAssets) * 100 : 0;
              const diffPct = actualPct - r.targetPct;
              const targetAmt = Math.round(ov.totalAssets * (r.targetPct / 100));
              const rebalance = targetAmt - r.actual;
              return `
                <tr>
                  <td>${r.label}</td>
                  <td class="num">${formatMoney(r.actual)}</td>
                  <td class="num">${actualPct.toFixed(1)}%</td>
                  <td class="num">${r.targetPct}%</td>
                  <td class="num">${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(1)}%</td>
                  <td class="num ${rebalance >= 0 ? 'gain' : 'loss'}">${rebalance >= 0 ? '應買入 ' : '應減碼 '}${formatMoney(Math.abs(rebalance))}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
      <form id="alloc-target-form" style="margin-top:16px;">
        <h3 style="margin:0 0 8px;font-size:1rem;">修改目標比例（合計必須等於 100%）</h3>
        <div class="form-row">
          <div class="form-group"><label for="t-cash">現金比例 (%)</label><input type="number" id="t-cash" min="0" max="100" value="${t.cash}" /></div>
          <div class="form-group"><label for="t-stock">股票比例 (%)</label><input type="number" id="t-stock" min="0" max="100" value="${t.stock}" /></div>
          <div class="form-group"><label for="t-other">其他比例 (%)</label><input type="number" id="t-other" min="0" max="100" value="${t.other}" /></div>
          <div class="form-group"><label for="t-drift">偏離提醒門檻 (%)</label><input type="number" id="t-drift" min="1" max="50" value="${state.data.allocationTargets?.driftThreshold || 5}" /></div>
        </div>
        <button type="submit" class="btn btn-primary">儲存目標配置</button>
      </form>
    </section>
  `;
}

function renderGoalsView() {
  const ov = computeOverview(state.data);
  return `
    <div style="margin-bottom:12px;"><a href="#/settings" class="btn btn-secondary btn-sm">← 返回我的／設定</a></div>
    <section class="card">
      <div class="card-header"><h2 class="card-title">理財目標（短／中／長期）</h2></div>
      ${(state.data.goals || []).map((g) => {
        const pct = g.targetAmount > 0 ? Math.min(100, Math.round((ov.netWorth / g.targetAmount) * 100)) : 0;
        return `
          <div class="kpi-box" style="margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;">
              <strong>${escapeHtml(g.name)}</strong>
              <span class="badge badge-info">${g.horizon === 'long' ? '長期' : g.horizon === 'mid' ? '中期' : '短期'}｜期限 ${escapeHtml(g.deadline)}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="card-subtitle">目前淨資產 ${formatMoney(ov.netWorth)} ／ 目標 ${formatMoney(g.targetAmount)}（${pct}%）</div>
          </div>
        `;
      }).join('')}
      <form id="goal-form" style="margin-top:14px;">
        <h3 style="margin:0 0 8px;font-size:1rem;">新增理財目標</h3>
        <div class="form-row">
          <div class="form-group"><label for="g-name">目標名稱</label><input type="text" id="g-name" required placeholder="例如：緊急預備金 15 萬" /></div>
          <div class="form-group"><label for="g-amt">目標金額（元）</label><input type="number" id="g-amt" min="1" step="1" required /></div>
          <div class="form-group"><label for="g-date">目標期限</label><input type="date" id="g-date" required value="2027-06-30" /></div>
          <div class="form-group">
            <label for="g-horizon">期間分類</label>
            <select id="g-horizon"><option value="short">短期（1 年內）</option><option value="mid">中期（1–5 年）</option><option value="long">長期（5 年以上）</option></select>
          </div>
        </div>
        <button type="submit" class="btn btn-primary">新增目標</button>
      </form>
    </section>
  `;
}

function renderProjectionView() {
  const ov = computeOverview(state.data);
  const monthlySave = Math.max(0, ov.curMonthSummary.net);
  return `
    <div style="margin-bottom:12px;"><a href="#/settings" class="btn btn-secondary btn-sm">← 返回我的／設定</a></div>
    <section class="card">
      <div class="card-header"><h2 class="card-title">未來財務試算（保守／中性／樂觀）</h2></div>
      <div class="alert-box alert-warn">此為依您輸入假設的試算，不是預測，也不保證報酬。</div>
      <form id="proj-form" class="form-row">
        <div class="form-group"><label for="p-save">每月投入／儲蓄（元）</label><input type="number" id="p-save" value="${monthlySave}" min="0" step="100" /></div>
        <div class="form-group"><label for="p-years">試算年數（1–30 年）</label><input type="number" id="p-years" value="10" min="1" max="30" /></div>
        <div class="form-group"><label for="p-rate">保守年化報酬率 (%)</label><input type="number" id="p-rate" value="4" step="0.5" /></div>
        <div class="form-group"><label for="p-inf">預估通膨率 (%)</label><input type="number" id="p-inf" value="2" step="0.5" /></div>
      </form>
      <button type="button" id="btn-run-proj" class="btn btn-primary" style="margin-bottom:12px;">計算三情境推估</button>
      <div id="proj-result"></div>
    </section>
  `;
}

function renderSettingsView() {
  const settings = state.data.profile?.settings || {};
  return `
    <section class="card">
      <div class="card-header"><h2 class="card-title">我的帳戶與擴充功能入口</h2></div>
      <div class="chip-row">
        <a href="#/accounts" class="btn btn-secondary">🏦 帳戶管理</a>
        <a href="#/allocation" class="btn btn-secondary">⚖️ 資產配置與再平衡</a>
        <a href="#/goals" class="btn btn-secondary">🎯 理財目標</a>
        <a href="#/projection" class="btn btn-secondary">🔮 未來財務試算</a>
      </div>
    </section>

    <section class="card">
      <div class="card-header"><h2 class="card-title">顯示與計算偏好設定</h2></div>
      <div class="form-row">
        <div class="form-group">
          <label for="set-theme">深淺色主題</label>
          <select id="set-theme">
            <option value="light" ${settings.theme !== 'dark' ? 'selected' : ''}>淺色（藍白簡約）</option>
            <option value="dark" ${settings.theme === 'dark' ? 'selected' : ''}>深色模式</option>
          </select>
        </div>
        <div class="form-group">
          <label for="set-tw-color">損益色彩習慣</label>
          <select id="set-tw-color">
            <option value="tw" ${settings.twStockColor !== false ? 'selected' : ''}>台股習慣（紅漲綠跌）</option>
            <option value="intl" ${settings.twStockColor === false ? 'selected' : ''}>國際習慣（綠漲紅跌）</option>
          </select>
        </div>
        <div class="form-group">
          <label for="set-cost-method">股票成本計算法</label>
          <select id="set-cost-method">
            <option value="avg" ${settings.costMethod !== 'fifo' ? 'selected' : ''}>平均成本法（預設）</option>
            <option value="fifo" ${settings.costMethod === 'fifo' ? 'selected' : ''}>先進先出法 (FIFO)</option>
          </select>
        </div>
        <div class="form-group">
          <label for="set-fx-usd">USD / TWD 參考匯率</label>
          <input type="number" id="set-fx-usd" step="0.1" value="${state.data.fxRates?.USDTWD?.rate || 32.5}" />
        </div>
      </div>
      <button type="button" id="btn-save-settings" class="btn btn-primary">套用設定</button>
    </section>

    <section class="card">
      <div class="card-header"><h2 class="card-title">資料管理與隱私</h2></div>
      <div class="chip-row">
        <button type="button" id="btn-export-json" class="btn btn-secondary">匯出 JSON 備份</button>
        <button type="button" id="btn-export-csv" class="btn btn-secondary">匯出收支 CSV</button>
        <button type="button" id="btn-delete-all" class="btn btn-danger">清除／刪除全部資料</button>
      </div>
    </section>
  `;
}

// ============================================================================
// 8. 路由與事件綁定
// ============================================================================
function navigate(hash) {
  window.location.hash = hash;
}

function renderCurrentRoute() {
  const hash = window.location.hash || '#/';
  const route = hash.replace(/^#/, '') || '/';
  state.route = route;

  // 更新導覽列 active 樣式
  const topSection = '/' + (route.split('/')[1] || '');
  document.querySelectorAll('.nav-link, .bottom-nav-item').forEach((el) => {
    el.classList.toggle('active', el.dataset.route === topSection);
  });

  const container = document.getElementById('app-content');
  if (route === '/login') {
    container.innerHTML = renderLoginView();
  } else if (route === '/' || route === '') {
    container.innerHTML = renderHomeView();
    mountHomeCharts();
  } else if (route === '/transactions') {
    container.innerHTML = renderTransactionsView();
  } else if (route === '/portfolio') {
    container.innerHTML = renderPortfolioView();
  } else if (route.startsWith('/portfolio/')) {
    const symbol = decodeURIComponent(route.replace('/portfolio/', ''));
    container.innerHTML = renderStockDetailView(symbol);
  } else if (route === '/insights') {
    container.innerHTML = renderInsightsView();
    mountInsightsCharts();
  } else if (route === '/accounts') {
    container.innerHTML = renderAccountsView();
  } else if (route === '/allocation') {
    container.innerHTML = renderAllocationView();
  } else if (route === '/goals') {
    container.innerHTML = renderGoalsView();
  } else if (route === '/projection') {
    container.innerHTML = renderProjectionView();
  } else if (route === '/settings') {
    container.innerHTML = renderSettingsView();
  } else {
    container.innerHTML = renderHomeView();
    mountHomeCharts();
  }
}

function bindAppEvents() {
  window.addEventListener('hashchange', renderCurrentRoute);
  window.addEventListener('online', updateNetworkBadge);
  window.addEventListener('offline', updateNetworkBadge);

  document.getElementById('fab-quick-add').addEventListener('click', () => openQuickAdd('expense'));
  document.getElementById('quick-add-form').addEventListener('submit', handleQuickAddSubmit);

  document.getElementById('btn-header-auth').addEventListener('click', () => {
    if (state.mode === 'firebase' && state.user) signOutUser();
    else signInWithGoogle();
  });
  document.getElementById('btn-banner-login').addEventListener('click', signInWithGoogle);
  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    state.data = createSeedDemoData();
    saveDemoData();
    applyUiPreferences();
    showToast('已重置測試範例資料');
    renderCurrentRoute();
  });

  // 彈窗關閉
  document.addEventListener('click', async (e) => {
    const closeId = e.target.closest('[data-close-modal]')?.dataset.closeModal;
    if (closeId) closeModal(closeId);

    const txTypeBtn = e.target.closest('[data-tx-type]');
    if (txTypeBtn) {
      quickAddType = txTypeBtn.dataset.txType;
      document.querySelectorAll('#quick-add-modal .seg-btn').forEach((b) => b.classList.toggle('active', b === txTypeBtn));
      populateQuickAddSelects();
    }

    if (e.target.id === 'btn-login-google') signInWithGoogle();
    if (e.target.id === 'btn-enter-demo') navigate('#/');
    if (e.target.id === 'btn-dismiss-onboarding') {
      state.data.profile.onboardingDismissed = true;
      saveDemoData();
      renderCurrentRoute();
    }

    if (e.target.id === 'btn-trace-portfolio') {
      const ov = computeOverview(state.data);
      const s = ov.stockSummary;
      openDetailModal('投資績效計算公式與資料來源', `
        <div class="formula-box">未實現損益 ＝ 股票總市值 (${formatMoney(s.totalMarketValue)}) − 投資總成本 (${formatMoney(s.totalCost)}) ＝ ${formatMoney(s.totalUnrealizedPnL, true)}
總報酬率 ＝ (未實現損益 + 已實現損益 + 累積股息) ÷ 投資總成本
＝ (${formatMoney(s.totalUnrealizedPnL)} + ${formatMoney(s.totalRealizedPnL)} + ${formatMoney(s.totalDividend)}) ÷ ${formatMoney(s.totalCost)}
＝ ${formatPct(s.totalReturnPct)}</div>
        <p class="card-subtitle" style="margin-top:10px;">所有數字均由 <code>trades</code> 交易紀錄即時計算，不可手動竄改報酬率。</p>
      `);
    }

    const allocTab = e.target.closest('[data-alloc-tab]')?.dataset.allocTab;
    if (allocTab) {
      state.homeAllocTab = allocTab;
      renderCurrentRoute();
    }
    const txTab = e.target.closest('[data-tx-tab]')?.dataset.txTab;
    if (txTab) {
      state.txViewTab = txTab;
      renderCurrentRoute();
    }
    const insTab = e.target.closest('[data-ins-tab]')?.dataset.insTab;
    if (insTab) {
      state.insightsTab = insTab;
      renderCurrentRoute();
    }
    const marketTab = e.target.closest('[data-market-tab]')?.dataset.marketTab;
    if (marketTab) {
      state.portfolioMarketTab = marketTab;
      renderCurrentRoute();
    }

    const stockSym = e.target.closest('[data-open-stock]')?.dataset.openStock;
    if (stockSym) navigate(`#/portfolio/${encodeURIComponent(stockSym)}`);

    const delTxId = e.target.closest('[data-del-tx]')?.dataset.delTx;
    if (delTxId) {
      state.data.transactions = state.data.transactions.filter((t) => t.id !== delTxId);
      saveDemoData();
      deleteDocFromFirestore('transactions', delTxId);
      recordTodaySnapshot();
      showToast('已刪除紀錄');
      renderCurrentRoute();
    }

    const editTxId = e.target.closest('[data-edit-tx]')?.dataset.editTx;
    if (editTxId) {
      const tx = state.data.transactions.find((t) => t.id === editTxId);
      if (tx) {
        openDetailModal('編輯交易紀錄', `
          <form id="edit-tx-form" data-id="${tx.id}">
            <div class="form-group"><label>金額（元）</label><input type="number" id="et-amt" value="${tx.amount}" min="1" step="1" required /></div>
            <div class="form-group"><label>日期</label><input type="date" id="et-date" value="${tx.date}" required /></div>
            <div class="form-group"><label>備註（多行文字框）</label><textarea id="et-note" rows="3">${escapeHtml(tx.note || '')}</textarea></div>
            <button type="submit" class="btn btn-primary">儲存修改</button>
          </form>
        `);
      }
    }

    if (e.target.id === 'btn-clear-tx-filter') {
      state.txSearch = { month: monthStr(0), categoryId: '', accountId: '', minAmount: '', maxAmount: '', keyword: '' };
      renderCurrentRoute();
    }

    if (e.target.id === 'btn-fetch-live-all') {
      const syms = [...new Set(state.data.trades.map((t) => t.symbol))];
      if (!syms.length) return showToast('目前沒有持股可更新報價', 'warn');
      showToast('正在向證交所 API 取得最新報價...');
      let okCount = 0;
      for (const sym of syms) {
        const res = await fetchLiveQuote(sym);
        if (res.ok) okCount++;
      }
      if (okCount > 0) {
        recordTodaySnapshot();
        showToast(`已成功更新 ${okCount} 檔股票報價`);
        renderCurrentRoute();
      } else {
        showToast('無法從瀏覽器直接連線證交所 API（可能受 CORS 限制），維持使用手動／快取價格（非即時報價）', 'warn');
      }
    }

    const singleLiveBtn = e.target.closest('#btn-fetch-live-single');
    if (singleLiveBtn) {
      const sym = singleLiveBtn.dataset.symbol;
      showToast(`正在取得 ${sym} 即時報價...`);
      const res = await fetchLiveQuote(sym);
      if (res.ok) {
        recordTodaySnapshot();
        showToast(`已更新 ${sym} 即時報價`);
        renderCurrentRoute();
      } else {
        showToast(`${res.error}，維持非即時報價`, 'warn');
      }
    }

    if (e.target.id === 'btn-open-trade-modal') {
      const activeAccs = state.data.accounts.filter((a) => !a.archived);
      openDetailModal('新增股票交易／股利紀錄', `
        <form id="add-trade-form">
          <div class="form-row">
            <div class="form-group"><label>市場分類</label>
              <select id="tr-market">
                <option value="TW">台股（新台幣元）</option>
                <option value="US">美股（美元 USD）</option>
              </select>
            </div>
            <div class="form-group"><label>交易類型</label>
              <select id="tr-side">
                <option value="buy">買進</option>
                <option value="sell">賣出</option>
                <option value="cashDividend">現金股利</option>
                <option value="stockDividend">股票股利</option>
              </select>
            </div>
            <div class="form-group"><label>交割帳戶</label>
              <select id="tr-acc">${activeAccs.map((a) => `<option value="${a.id}">${escapeHtml(a.name)}</option>`).join('')}</select>
            </div>
            <div class="form-group"><label>股票代號</label><input type="text" id="tr-sym" required placeholder="台股 2330 / 美股 AAPL" /></div>
            <div class="form-group"><label>股票名稱</label><input type="text" id="tr-name" required placeholder="台積電 / Apple" /></div>
            <div class="form-group"><label>股數（整數）</label><input type="number" id="tr-qty" min="1" step="1" required /></div>
            <div class="form-group" id="tr-buy-group"><label for="tr-buy-price">買入價（<span id="tr-cur-unit-1">元</span>）</label><input type="number" id="tr-buy-price" min="0" step="0.01" placeholder="買進時必填" /></div>
            <div class="form-group" id="tr-sell-group"><label for="tr-sell-price">賣出價（<span id="tr-cur-unit-2">元</span>）</label><input type="number" id="tr-sell-price" min="0" step="0.01" placeholder="賣出時必填（可選填）" /></div>
            <div class="form-group hidden" id="tr-div-group"><label for="tr-div-price">每股股利（<span id="tr-cur-unit-3">元</span>）</label><input type="number" id="tr-div-price" min="0" step="0.01" placeholder="例如 4" /></div>
            <div class="form-group"><label>手續費（<span id="tr-cur-unit-4">元</span>）</label><input type="number" id="tr-fee" min="0" step="0.01" value="0" /></div>
            <div class="form-group"><label>交易日期</label><input type="date" id="tr-date" value="${todayStr()}" required /></div>
          </div>
          <button type="submit" class="btn btn-primary">儲存交易紀錄</button>
        </form>
      `);
    }

    const delTradeId = e.target.closest('[data-del-trade]')?.dataset.delTrade;
    if (delTradeId) {
      state.data.trades = state.data.trades.filter((t) => t.id !== delTradeId);
      saveDemoData();
      deleteDocFromFirestore('trades', delTradeId);
      recordTodaySnapshot();
      showToast('已刪除股票交易紀錄');
      renderCurrentRoute();
    }

    if (e.target.id === 'btn-open-fx-modal') {
      const defRate = state.data.fxRates?.USDTWD?.rate || 32.5;
      openDetailModal('新增購買外幣／換匯紀錄', `
        <form id="add-fx-form">
          <div class="form-row">
            <div class="form-group"><label for="fx-side">交易類型</label>
              <select id="fx-side">
                <option value="buy">買入外幣</option>
                <option value="sell">賣出外幣（換回台幣）</option>
              </select>
            </div>
            <div class="form-group"><label for="fx-cur">外幣幣別</label>
              <select id="fx-cur">
                <option value="USD">USD 美元</option>
                <option value="JPY">JPY 日圓</option>
                <option value="EUR">EUR 歐元</option>
                <option value="HKD">HKD 港幣</option>
              </select>
            </div>
            <div class="form-group"><label for="fx-amt">外幣金額</label><input type="number" id="fx-amt" min="0.01" step="0.01" required placeholder="例如 100" /></div>
            <div class="form-group"><label for="fx-rate">換匯匯率</label><input type="number" id="fx-rate" min="0.001" step="0.001" value="${defRate}" required /></div>
            <div class="form-group"><label for="fx-twd">台幣金額（整數元）</label><input type="number" id="fx-twd" min="1" step="1" required placeholder="自動計算或手動輸入" /></div>
            <div class="form-group"><label for="fx-date">交易日期</label><input type="date" id="fx-date" value="${todayStr()}" required /></div>
          </div>
          <div class="form-group"><label for="fx-note">備註（多行文字框）</label><textarea id="fx-note" rows="2" placeholder="例如：銀行網銀換匯"></textarea></div>
          <button type="submit" class="btn btn-primary">儲存外幣紀錄</button>
        </form>
      `);
    }

    const delFxId = e.target.closest('[data-del-fx]')?.dataset.delFx;
    if (delFxId) {
      state.data.fxTrades = (state.data.fxTrades || []).filter((f) => f.id !== delFxId);
      saveDemoData();
      deleteDocFromFirestore('fxTrades', delFxId);
      showToast('已刪除購買外幣紀錄');
      renderCurrentRoute();
    }

    const applyRecId = e.target.closest('[data-apply-rec]')?.dataset.applyRec;
    if (applyRecId) {
      const rec = state.data.recurring.find((r) => r.id === applyRecId);
      if (rec) {
        const tx = {
          id: `tx-${Date.now()}`,
          type: rec.type,
          amount: rec.amount,
          currency: 'TWD',
          accountId: rec.accountId,
          toAccountId: '',
          categoryId: rec.categoryId,
          date: todayStr(),
          note: `週期性項目：${rec.title}`,
          tags: ['週期性'],
        };
        state.data.transactions.unshift(tx);
        saveDemoData();
        syncDocToFirestore('transactions', tx.id, tx);
        showToast(`已產生「${rec.title}」本月紀錄`);
        renderCurrentRoute();
      }
    }

    const adjAccId = e.target.closest('[data-adjust-acc]')?.dataset.adjustAcc;
    if (adjAccId) {
      openDetailModal('帳戶餘額調整（不計入一般收支）', `
        <form id="adjust-acc-form" data-acc="${adjAccId}">
          <div class="form-group"><label>調整金額（可輸入正數或負數整數）</label><input type="number" id="adj-amt" step="1" required /></div>
          <div class="form-group"><label>備註</label><input type="text" id="adj-note" value="對帳餘額調整" /></div>
          <button type="submit" class="btn btn-primary">確認調整</button>
        </form>
      `);
    }

    if (e.target.id === 'btn-run-proj') {
      const ov = computeOverview(state.data);
      const saveM = Number(document.getElementById('p-save').value) || 0;
      const years = Math.min(30, Math.max(1, Number(document.getElementById('p-years').value) || 10));
      const baseRate = Number(document.getElementById('p-rate').value) || 4;
      const inf = Number(document.getElementById('p-inf').value) || 2;
      const sim = (rPct) => {
        let bal = ov.netWorth;
        const realMonthly = (rPct - inf) / 100 / 12;
        for (let m = 0; m < years * 12; m++) bal = bal * (1 + realMonthly) + saveM;
        return Math.round(bal);
      };
      document.getElementById('proj-result').innerHTML = `
        <div class="grid-3">
          <div class="kpi-box"><div class="kpi-label">保守（${baseRate}%）</div><div class="kpi-value">${formatMoney(sim(baseRate))}</div></div>
          <div class="kpi-box"><div class="kpi-label">中性（${baseRate + 2}%）</div><div class="kpi-value">${formatMoney(sim(baseRate + 2))}</div></div>
          <div class="kpi-box"><div class="kpi-label">樂觀（${baseRate + 4}%）</div><div class="kpi-value">${formatMoney(sim(baseRate + 4))}</div></div>
        </div>
      `;
    }

    if (e.target.id === 'btn-save-settings') {
      state.data.profile.settings = {
        ...state.data.profile.settings,
        theme: document.getElementById('set-theme').value,
        twStockColor: document.getElementById('set-tw-color').value === 'tw',
        costMethod: document.getElementById('set-cost-method').value,
      };
      const fxVal = Number(document.getElementById('set-fx-usd').value);
      if (fxVal > 0) {
        state.data.fxRates.USDTWD = { rate: fxVal, rateDate: todayStr(), source: '使用者設定' };
      }
      saveDemoData();
      applyUiPreferences();
      showToast('設定已套用');
      renderCurrentRoute();
    }

    if (e.target.id === 'btn-export-json') {
      const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `wealthnote-backup-${todayStr()}.json`;
      a.click();
    }

    if (e.target.id === 'btn-export-csv') {
      const rows = [['date', 'type', 'amount', 'category', 'account', 'note']];
      for (const t of state.data.transactions) {
        rows.push([t.date, t.type, t.amount, getCategoryName(t.categoryId), getAccountName(t.accountId), (t.note || '').replaceAll('\n', ' ')]);
      }
      const csv = '\uFEFF' + rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `wealthnote-transactions-${todayStr()}.csv`;
      a.click();
    }

    if (e.target.id === 'btn-delete-all') {
      if (confirm('確定要清除所有資料嗎？此操作無法復原。')) {
        if (state.mode === 'demo') {
          localStorage.removeItem(DEMO_STORAGE_KEY);
          state.data = createSeedDemoData();
          saveDemoData();
          showToast('已清除並重置測試資料');
          renderCurrentRoute();
        } else {
          showToast('正式帳號請至 Firebase 主控台或使用登出清除快取', 'warn');
        }
      }
    }
  });

  // 動態表單提交委派
  document.addEventListener('submit', async (e) => {
    if (e.target.id === 'edit-tx-form') {
      e.preventDefault();
      const id = e.target.dataset.id;
      const amtRes = parseIntAmount(document.getElementById('et-amt').value, false);
      if (!amtRes.ok) return showToast(amtRes.error, 'error');
      const tx = state.data.transactions.find((t) => t.id === id);
      if (tx) {
        tx.amount = amtRes.value;
        tx.date = document.getElementById('et-date').value;
        tx.note = document.getElementById('et-note').value.trim();
        saveDemoData();
        await syncDocToFirestore('transactions', tx.id, tx);
        recordTodaySnapshot();
        closeModal('detail-modal');
        showToast('已更新交易紀錄');
        renderCurrentRoute();
      }
    }

    if (e.target.id === 'budget-form') {
      e.preventDefault();
      const curMonth = monthStr(0);
      const totalRes = parseIntAmount(document.getElementById('b-total').value, true);
      if (!totalRes.ok || totalRes.value < 0) return showToast('預算金額不可為負數或小數', 'error');
      const existing = state.data.budgets[curMonth] || { total: 0, rollover: false, byCategory: {} };
      existing.total = totalRes.value;
      existing.rollover = document.getElementById('b-rollover').checked;
      const catId = document.getElementById('b-cat').value;
      const catRaw = document.getElementById('b-cat-amt').value;
      if (catRaw !== '') {
        const catRes = parseIntAmount(catRaw, true);
        if (!catRes.ok || catRes.value < 0) return showToast('類別預算不可為負數', 'error');
        existing.byCategory[catId] = catRes.value;
      }
      state.data.budgets[curMonth] = existing;
      saveDemoData();
      await syncDocToFirestore('budgets', curMonth, existing);
      showToast('已儲存本月預算設定');
      renderCurrentRoute();
    }

    if (e.target.id === 'add-trade-form') {
      e.preventDefault();
      const market = document.getElementById('tr-market')?.value || 'TW';
      const side = document.getElementById('tr-side').value;
      const qtyRes = parseIntAmount(document.getElementById('tr-qty').value, false);
      if (!qtyRes.ok) {
        return showToast('股數必須為大於 0 的整數', 'error');
      }
      const parseStockPrice = (raw, allowZero = false) => {
        if (market === 'US') {
          if (raw === null || raw === undefined || String(raw).trim() === '') return { ok: false, error: '請輸入美元價格' };
          const num = Number(raw);
          if (!Number.isFinite(num) || (allowZero ? num < 0 : num <= 0)) return { ok: false, error: '美元價格無效' };
          return { ok: true, value: Math.round(num * 100) };
        }
        return parseIntAmount(raw, allowZero);
      };

      const accountId = document.getElementById('tr-acc').value;
      const symbol = document.getElementById('tr-sym').value.trim().toUpperCase();
      const name = document.getElementById('tr-name').value.trim();
      const rawFee = Math.max(0, Number(document.getElementById('tr-fee').value) || 0);
      const fee = market === 'US' ? Math.round(rawFee * 100) : Math.round(rawFee);
      const date = document.getElementById('tr-date').value || todayStr();

      const buyRaw = document.getElementById('tr-buy-price')?.value ?? '';
      const sellRaw = document.getElementById('tr-sell-price')?.value ?? '';
      const divRaw = document.getElementById('tr-div-price')?.value ?? '';

      const tradesToCreate = [];
      if (side === 'buy') {
        const buyRes = parseStockPrice(buyRaw, false);
        if (!buyRes.ok) return showToast('請輸入有效的買入價', 'error');
        tradesToCreate.push({ side: 'buy', price: buyRes.value, fee });
        if (sellRaw !== '') {
          const sellRes = parseStockPrice(sellRaw, false);
          if (!sellRes.ok) return showToast('賣出價格式不正確', 'error');
          tradesToCreate.push({ side: 'sell', price: sellRes.value, fee: 0 });
        }
      } else if (side === 'sell') {
        const sellRes = parseStockPrice(sellRaw, false);
        if (!sellRes.ok) return showToast('請輸入有效的賣出價', 'error');
        if (buyRaw !== '') {
          const buyRes = parseStockPrice(buyRaw, false);
          if (!buyRes.ok) return showToast('買入價格式不正確', 'error');
          tradesToCreate.push({ side: 'buy', price: buyRes.value, fee: 0 });
        }
        tradesToCreate.push({ side: 'sell', price: sellRes.value, fee });
      } else if (side === 'cashDividend') {
        const divRes = parseStockPrice(divRaw, true);
        if (!divRes.ok || divRes.value < 0) return showToast('請輸入有效的每股股利', 'error');
        tradesToCreate.push({ side: 'cashDividend', price: divRes.value, fee });
      } else {
        tradesToCreate.push({ side: 'stockDividend', price: 0, fee: 0 });
      }

      for (let i = 0; i < tradesToCreate.length; i++) {
        const item = tradesToCreate[i];
        const tr = {
          id: `tr-${Date.now()}-${i}`,
          accountId,
          symbol,
          name,
          market,
          side: item.side,
          quantity: qtyRes.value,
          price: item.price,
          fee: item.fee,
          tax: 0,
          date,
        };
        state.data.trades.push(tr);
        if (!state.data.marketPrices[tr.symbol] && item.side === 'buy') {
          state.data.marketPrices[tr.symbol] = { name: tr.name, close: tr.price, priceDate: tr.date, source: '交易價預設（非即時報價）' };
        }
        await syncDocToFirestore('trades', tr.id, tr);
      }

      saveDemoData();
      recordTodaySnapshot();
      closeModal('detail-modal');
      showToast('已新增股票交易紀錄');
      renderCurrentRoute();
    }

    if (e.target.id === 'add-fx-form') {
      e.preventDefault();
      const side = document.getElementById('fx-side').value;
      const currency = document.getElementById('fx-cur').value;
      const foreignRaw = Number(document.getElementById('fx-amt').value);
      const rate = Number(document.getElementById('fx-rate').value);
      const twdRes = parseIntAmount(document.getElementById('fx-twd').value, false);
      if (!Number.isFinite(foreignRaw) || foreignRaw <= 0 || !Number.isFinite(rate) || rate <= 0 || !twdRes.ok) {
        return showToast('請輸入有效的外幣金額、匯率與台幣整數金額', 'error');
      }
      const foreignAmount = currency === 'JPY' ? Math.round(foreignRaw) : Math.round(foreignRaw * 100);
      const fx = {
        id: `fx-${Date.now()}`,
        side,
        currency,
        foreignAmount,
        rate,
        twdAmount: twdRes.value,
        date: document.getElementById('fx-date').value || todayStr(),
        note: document.getElementById('fx-note').value.trim(),
      };
      if (!Array.isArray(state.data.fxTrades)) state.data.fxTrades = [];
      state.data.fxTrades.push(fx);
      saveDemoData();
      await syncDocToFirestore('fxTrades', fx.id, fx);
      closeModal('detail-modal');
      showToast('已新增購買外幣紀錄');
      renderCurrentRoute();
    }

    if (e.target.id === 'update-price-form') {
      e.preventDefault();
      const symbol = decodeURIComponent(state.route.replace('/portfolio/', ''));
      const isUs = state.data.trades.some((t) => t.symbol === symbol && t.market === 'US');
      const rawVal = Number(document.getElementById('manual-price').value);
      let closeInt = 0;
      if (isUs) {
        if (!Number.isFinite(rawVal) || rawVal <= 0) return showToast('請輸入有效的美元股價', 'error');
        closeInt = Math.round(rawVal * 100);
      } else {
        const priceRes = parseIntAmount(rawVal, false);
        if (!priceRes.ok) return showToast(priceRes.error, 'error');
        closeInt = priceRes.value;
      }
      const existing = state.data.marketPrices[symbol] || { name: symbol };
      state.data.marketPrices[symbol] = {
        name: existing.name,
        close: closeInt,
        priceDate: todayStr(),
        priceTime: '',
        source: '使用者手動更新（非即時報價）',
        isLive: false,
      };
      saveDemoData();
      recordTodaySnapshot();
      showToast('已更新收盤／參考股價');
      renderCurrentRoute();
    }

    if (e.target.id === 'add-account-form') {
      e.preventDefault();
      const openRes = parseIntAmount(document.getElementById('acc-open').value, true);
      if (!openRes.ok) return showToast(openRes.error, 'error');
      const acc = {
        id: `acc-${Date.now()}`,
        name: document.getElementById('acc-name').value.trim(),
        institution: document.getElementById('acc-inst').value.trim(),
        type: document.getElementById('acc-type').value,
        currency: 'TWD',
        openingBalance: openRes.value,
        horizon: 'short',
        includeInNetWorth: true,
        archived: false,
      };
      state.data.accounts.push(acc);
      saveDemoData();
      await syncDocToFirestore('accounts', acc.id, acc);
      showToast('已新增帳戶');
      renderCurrentRoute();
    }

    if (e.target.id === 'adjust-acc-form') {
      e.preventDefault();
      const amtRes = parseIntAmount(document.getElementById('adj-amt').value, true);
      if (!amtRes.ok) return showToast(amtRes.error, 'error');
      const tx = {
        id: `tx-${Date.now()}`,
        type: 'adjust',
        amount: amtRes.value,
        currency: 'TWD',
        accountId: e.target.dataset.acc,
        toAccountId: '',
        categoryId: '',
        date: todayStr(),
        note: document.getElementById('adj-note').value.trim(),
        tags: ['餘額調整'],
      };
      state.data.transactions.push(tx);
      saveDemoData();
      await syncDocToFirestore('transactions', tx.id, tx);
      recordTodaySnapshot();
      closeModal('detail-modal');
      showToast('已完成餘額調整');
      renderCurrentRoute();
    }

    if (e.target.id === 'alloc-target-form') {
      e.preventDefault();
      const cash = Number(document.getElementById('t-cash').value) || 0;
      const stock = Number(document.getElementById('t-stock').value) || 0;
      const other = Number(document.getElementById('t-other').value) || 0;
      if (cash + stock + other !== 100) {
        return showToast('目標配置比例合計必須等於 100%！', 'error');
      }
      state.data.allocationTargets = {
        targets: { cash, stock, other },
        driftThreshold: Number(document.getElementById('t-drift').value) || 5,
      };
      saveDemoData();
      await syncDocToFirestore('allocationTargets', 'default', state.data.allocationTargets);
      showToast('已儲存目標配置');
      renderCurrentRoute();
    }

    if (e.target.id === 'goal-form') {
      e.preventDefault();
      const amtRes = parseIntAmount(document.getElementById('g-amt').value, false);
      if (!amtRes.ok) return showToast(amtRes.error, 'error');
      const goal = {
        id: `goal-${Date.now()}`,
        name: document.getElementById('g-name').value.trim(),
        targetAmount: amtRes.value,
        deadline: document.getElementById('g-date').value,
        horizon: document.getElementById('g-horizon').value,
        accountIds: [],
      };
      state.data.goals.push(goal);
      saveDemoData();
      await syncDocToFirestore('goals', goal.id, goal);
      showToast('已新增理財目標');
      renderCurrentRoute();
    }

    if (e.target.id === 'recurring-form') {
      e.preventDefault();
      const amtRes = parseIntAmount(document.getElementById('rec-amt').value, false);
      if (!amtRes.ok) return showToast(amtRes.error, 'error');
      const rec = {
        id: `rec-${Date.now()}`,
        title: document.getElementById('rec-title').value.trim(),
        type: 'expense',
        amount: amtRes.value,
        categoryId: 'cat-housing',
        accountId: state.data.accounts[0]?.id || 'acc-bank',
        dayOfMonth: 1,
      };
      state.data.recurring.push(rec);
      saveDemoData();
      showToast('已新增週期性項目');
      renderCurrentRoute();
    }
  });

  // 搜尋欄位即時篩選 & CSV 匯入
  document.addEventListener('input', (e) => {
    if (['fx-amt', 'fx-rate'].includes(e.target.id)) {
      const fAmt = Number(document.getElementById('fx-amt')?.value);
      const rate = Number(document.getElementById('fx-rate')?.value);
      const twdEl = document.getElementById('fx-twd');
      if (twdEl && Number.isFinite(fAmt) && fAmt > 0 && Number.isFinite(rate) && rate > 0) {
        twdEl.value = Math.round(fAmt * rate);
      }
    }

    if (['f-month', 'f-cat', 'f-min', 'f-max', 'f-kw'].includes(e.target.id)) {
      state.txSearch.month = document.getElementById('f-month')?.value || '';
      state.txSearch.categoryId = document.getElementById('f-cat')?.value || '';
      state.txSearch.minAmount = document.getElementById('f-min')?.value || '';
      state.txSearch.maxAmount = document.getElementById('f-max')?.value || '';
      state.txSearch.keyword = document.getElementById('f-kw')?.value || '';
      renderCurrentRoute();
    }
  });

  document.addEventListener('change', async (e) => {
    if (e.target.id === 'tr-market') {
      const unit = e.target.value === 'US' ? '美元 USD' : '元';
      ['tr-cur-unit-1', 'tr-cur-unit-2', 'tr-cur-unit-3', 'tr-cur-unit-4'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = unit;
      });
    }

    if (e.target.id === 'tr-side') {
      const side = e.target.value;
      const isBuyOrSell = side === 'buy' || side === 'sell';
      document.getElementById('tr-buy-group')?.classList.toggle('hidden', !isBuyOrSell);
      document.getElementById('tr-sell-group')?.classList.toggle('hidden', !isBuyOrSell);
      document.getElementById('tr-div-group')?.classList.toggle('hidden', side !== 'cashDividend');
    }

    if (e.target.id === 'csv-file' && e.target.files?.[0]) {
      const text = await e.target.files[0].text();
      const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      let imported = 0;
      for (const line of lines.slice(1)) {
        const [date, type, amtStr, catName, note] = line.split(',').map((s) => s.trim());
        const amtRes = parseIntAmount(amtStr, false);
        if (!date || !amtRes.ok || !['expense', 'income'].includes(type)) continue;
        const cat = state.data.categories.find((c) => c.name === catName) || state.data.categories[0];
        state.data.transactions.push({
          id: `tx-csv-${Date.now()}-${imported}`,
          type,
          amount: amtRes.value,
          currency: 'TWD',
          accountId: state.data.accounts[0]?.id || 'acc-bank',
          toAccountId: '',
          categoryId: cat.id,
          date,
          note: note || 'CSV 匯入',
          tags: ['CSV'],
        });
        imported++;
      }
      saveDemoData();
      showToast(`已於瀏覽器解析並匯入 ${imported} 筆紀錄`);
      renderCurrentRoute();
    }
  });
}

// ============================================================================
// 9. 初始化啟動
// ============================================================================
function bootstrap() {
  state.data = loadDemoData();
  updateNetworkBadge();
  updateAuthUI();
  applyUiPreferences();
  bindAppEvents();
  renderCurrentRoute();
  initFirebase();
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  bootstrap();
}
