import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  PARTNER_TIERS,
  PROMO_CODES,
  RANKS,
  ROULETTE_CASES,
  type PartnerTier,
  type PromoDefinition,
  type RankTier,
  type RouletteDrop,
} from '../data/loyalty';

export type Language = 'ru' | 'en';

export interface UserProfile {
  id: string;
  nickname: string;
  email: string;
  avatarLetter: string;
  joinedAt: string;
  telegramLinked: boolean;
}

export interface OrderRecord {
  id: string;
  productSlug: string;
  productTitle: string;
  planLabel: string;
  quantity: number;
  paidRub: number;
  licenseKey: string;
  createdAt: string;
  expiresAt: string;
}

export interface ReferralEntry {
  id: string;
  friendName: string;
  date: string;
  orderRub: number;
  bonusRub: number;
  status: 'credited' | 'pending';
}

export interface RouletteHistoryEntry {
  id: string;
  caseName: string;
  dropLabel: string;
  rarity: RouletteDrop['rarity'];
  createdAt: string;
}

export interface PartnerState {
  approved: boolean;
  channelUrl: string;
  platform: string;
  promoCode: string;
  referredCount: number;
  turnoverUsd: number;
  availablePayoutRub: number;
}

export interface StoreState {
  lang: Language;
  user: UserProfile | null;
  lifetimeSpent: number;
  balance: number;
  souls: number;
  orders: OrderRecord[];
  referrals: ReferralEntry[];
  rouletteHistory: RouletteHistoryEntry[];
  activatedPromos: string[];
  activeDiscountPromo: PromoDefinition | null;
  partner: PartnerState;
  giveawayJoined: boolean;
  globalStats: {
    totalBonusRub: number;
    totalWinners: number;
    totalCasesOpened: number;
  };
}

const STORAGE_KEY = 'ghost_one_store_v1';

const DEFAULT_STATE: StoreState = {
  lang: 'ru',
  user: null,
  lifetimeSpent: 0,
  balance: 0,
  souls: 350,
  orders: [],
  referrals: [],
  rouletteHistory: [],
  activatedPromos: [],
  activeDiscountPromo: null,
  partner: {
    approved: false,
    channelUrl: '',
    platform: 'Telegram-каналы',
    promoCode: 'GHOST-MEDIA',
    referredCount: 0,
    turnoverUsd: 0,
    availablePayoutRub: 0,
  },
  giveawayJoined: false,
  globalStats: {
    totalBonusRub: 20780,
    totalWinners: 34,
    totalCasesOpened: 332,
  },
};

function generateLicenseKey(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const seg = () =>
    Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `GHOST-${seg()}-${seg()}-${seg()}`;
}

export function computeRank(spent: number): {
  current: RankTier;
  next: RankTier | null;
  progressPercent: number;
} {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (spent >= rank.thresholdRub) {
      current = rank;
    }
  }
  const idx = RANKS.findIndex((r) => r.id === current.id);
  const next = idx < RANKS.length - 1 ? RANKS[idx + 1] : null;
  if (!next) {
    return { current, next: null, progressPercent: 100 };
  }
  const span = next.thresholdRub - current.thresholdRub;
  const gained = spent - current.thresholdRub;
  return {
    current,
    next,
    progressPercent: Math.max(0, Math.min(100, Math.round((gained / span) * 100))),
  };
}

export function computePartnerTier(referred: number, turnoverUsd: number): PartnerTier {
  if (referred >= 150 && turnoverUsd >= 2000) return PARTNER_TIERS[2];
  if (referred >= 50 && turnoverUsd >= 500) return PARTNER_TIERS[1];
  return PARTNER_TIERS[0];
}

interface StoreContextValue extends StoreState {
  currentRank: RankTier;
  nextRank: RankTier | null;
  rankProgress: number;
  partnerTier: PartnerTier;
  setLang: (lang: Language) => void;
  login: (email: string, nickname?: string) => void;
  register: (email: string, nickname: string) => void;
  loginDemo: () => void;
  logout: () => void;
  activatePromo: (rawCode: string) => { ok: boolean; message: string };
  clearActiveDiscountPromo: () => void;
  purchaseProduct: (params: {
    productSlug: string;
    productTitle: string;
    planLabel: string;
    days: number;
    quantity: number;
    baseTotalRub: number;
    useBalance: boolean;
    promoCode?: string;
  }) => OrderRecord;
  spinRoulette: (caseId: string) => { ok: boolean; drop?: RouletteDrop; error?: string };
  addDemoSouls: (amount: number) => void;
  simulateReferralPurchase: () => void;
  applyPartner: (platform: string, channelUrl: string, customCode: string) => void;
  requestPartnerPayout: (currency: 'RUB' | 'USD') => void;
  enterGiveaway: () => void;
  toggleTelegramLink: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoreState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // ignore invalid storage
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota error
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = state.lang;
    document.title =
      state.lang === 'en'
        ? 'Ghost — Private Game Cheats | Buy a Premium Cheat | Ghost'
        : 'Ghost — приватные читы для игр | Купить премиум чит | Ghost';
  }, [state.lang]);

  const { current: currentRank, next: nextRank, progressPercent: rankProgress } = useMemo(
    () => computeRank(state.lifetimeSpent),
    [state.lifetimeSpent]
  );

  const partnerTier = useMemo(
    () => computePartnerTier(state.partner.referredCount, state.partner.turnoverUsd),
    [state.partner.referredCount, state.partner.turnoverUsd]
  );

  const setLang = (lang: Language) => setState((prev) => ({ ...prev, lang }));

  const login = (email: string, nickname?: string) => {
    const cleanName = nickname?.trim() || email.split('@')[0] || 'PhantomUser';
    setState((prev) => ({
      ...prev,
      user: {
        id: 'USR-' + Math.floor(10000 + Math.random() * 90000),
        nickname: cleanName,
        email,
        avatarLetter: cleanName[0]?.toUpperCase() || 'G',
        joinedAt: new Date().toLocaleDateString('ru-RU'),
        telegramLinked: prev.user?.telegramLinked ?? false,
      },
      souls: Math.max(prev.souls, 250),
    }));
    toast.success(`Добро пожаловать, ${cleanName}!`);
  };

  const register = (email: string, nickname: string) => {
    const cleanName = nickname.trim() || email.split('@')[0];
    setState((prev) => ({
      ...prev,
      user: {
        id: 'USR-' + Math.floor(10000 + Math.random() * 90000),
        nickname: cleanName,
        email,
        avatarLetter: cleanName[0]?.toUpperCase() || 'G',
        joinedAt: new Date().toLocaleDateString('ru-RU'),
        telegramLinked: false,
      },
      souls: prev.souls + 350,
      activeDiscountPromo: prev.activeDiscountPromo ?? PROMO_CODES.GHOST15,
    }));
    toast.success('Аккаунт создан! Промокод GHOST15 (−15%) и +350 Душ начислены.');
  };

  const loginDemo = () => {
    setState((prev) => ({
      ...prev,
      user: {
        id: 'GHOST-7741',
        nickname: 'ShadowPhantom',
        email: 'phantom@ghost.one',
        avatarLetter: 'S',
        joinedAt: '12.09.2026',
        telegramLinked: true,
      },
      lifetimeSpent: prev.lifetimeSpent >= 3200 ? prev.lifetimeSpent : 3200,
      balance: prev.balance >= 450 ? prev.balance : 450,
      souls: prev.souls >= 850 ? prev.souls : 850,
      orders:
        prev.orders.length > 0
          ? prev.orders
          : [
              {
                id: 'ORD-88412',
                productSlug: 'ghost-rob-run',
                productTitle: 'Rob Run FULL',
                planLabel: '7 дней',
                quantity: 1,
                paidRub: 1500,
                licenseKey: 'GHOST-9F2K-4M8Q-7X1V',
                createdAt: '24.11.2026',
                expiresAt: '01.12.2026',
              },
              {
                id: 'ORD-87109',
                productSlug: 'ghost-arc-raiders',
                productTitle: 'Arc Raiders',
                planLabel: '30 дней',
                quantity: 1,
                paidRub: 2900,
                licenseKey: 'GHOST-3A8P-6Z1L-9W4C',
                createdAt: '02.11.2026',
                expiresAt: '02.12.2026',
              },
            ],
      referrals:
        prev.referrals.length > 0
          ? prev.referrals
          : [
              {
                id: 'REF-101',
                friendName: 'korsar_x',
                date: '21.11.2026',
                orderRub: 2500,
                bonusRub: 125,
                status: 'credited',
              },
              {
                id: 'REF-102',
                friendName: 'nekro_aim',
                date: '26.11.2026',
                orderRub: 1500,
                bonusRub: 75,
                status: 'credited',
              },
            ],
    }));
    toast.success('Вы вошли в демо-аккаунт (Ранг: Бездна · 850 Душ)');
  };

  const logout = () => {
    setState((prev) => ({ ...prev, user: null }));
    toast('Вы вышли из аккаунта');
  };

  const activatePromo = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { ok: false, message: 'Введите промокод' };
    }
    const def = PROMO_CODES[code];
    if (!def) {
      return { ok: false, message: `Промокод «${code}» не найден. Попробуйте WELCOME, SOULS или GHOST15.` };
    }

    if (def.kind === 'discount') {
      setState((prev) => ({
        ...prev,
        activeDiscountPromo: def,
      }));
      toast.success(`Промокод ${code} применён (${def.label})`);
      return { ok: true, message: `Скидка ${def.label} активирована для следующего заказа!` };
    }

    if (state.activatedPromos.includes(code)) {
      return { ok: false, message: `Промокод «${code}» уже был активирован на этом аккаунте.` };
    }

    if (def.kind === 'balance') {
      setState((prev) => ({
        ...prev,
        balance: prev.balance + def.value,
        activatedPromos: [...prev.activatedPromos, code],
        globalStats: {
          ...prev.globalStats,
          totalBonusRub: prev.globalStats.totalBonusRub + def.value,
        },
      }));
      toast.success(`+${def.value} ₽ зачислено на баланс!`);
      return { ok: true, message: `Успешно! На баланс начислено +${def.value} ₽.` };
    }

    setState((prev) => ({
      ...prev,
      souls: prev.souls + def.value,
      activatedPromos: [...prev.activatedPromos, code],
    }));
    toast.success(`+${def.value} Душ начислено для рулетки!`);
    return { ok: true, message: `Успешно! Получено +${def.value} Душ.` };
  };

  const clearActiveDiscountPromo = () =>
    setState((prev) => ({ ...prev, activeDiscountPromo: null }));

  const purchaseProduct: StoreContextValue['purchaseProduct'] = ({
    productSlug,
    productTitle,
    planLabel,
    days,
    quantity,
    baseTotalRub,
    useBalance,
    promoCode,
  }) => {
    const prevRank = computeRank(state.lifetimeSpent).current;
    const rankDiscountPct = state.user ? prevRank.discountPercent : 0;
    const promoDef = promoCode ? PROMO_CODES[promoCode.trim().toUpperCase()] : state.activeDiscountPromo;
    const promoPct = promoDef?.kind === 'discount' ? promoDef.value : 0;

    const afterRank = Math.round(baseTotalRub * (1 - rankDiscountPct / 100));
    const afterPromo = Math.round(afterRank * (1 - promoPct / 100));
    const balanceUsed = useBalance && state.user ? Math.min(state.balance, afterPromo) : 0;
    const finalPaid = Math.max(0, afterPromo - balanceUsed);
    const earnedSouls = Math.max(25, Math.round(finalPaid * 0.15));

    const now = new Date();
    const exp = new Date(now.getTime() + days * quantity * 86400000);
    const order: OrderRecord = {
      id: 'ORD-' + Math.floor(10000 + Math.random() * 89999),
      productSlug,
      productTitle,
      planLabel,
      quantity,
      paidRub: finalPaid,
      licenseKey: generateLicenseKey(),
      createdAt: now.toLocaleDateString('ru-RU'),
      expiresAt: exp.toLocaleDateString('ru-RU'),
    };

    const newSpent = state.lifetimeSpent + finalPaid;
    const newRank = computeRank(newSpent).current;

    setState((prev) => ({
      ...prev,
      lifetimeSpent: newSpent,
      balance: Math.max(0, prev.balance - balanceUsed),
      souls: prev.souls + earnedSouls,
      orders: [order, ...prev.orders],
      activeDiscountPromo: promoDef?.kind === 'discount' ? null : prev.activeDiscountPromo,
    }));

    if (newRank.id !== prevRank.id) {
      toast.success(`Поздравляем! Новый ранг: ${newRank.name} (−${newRank.discountPercent}% навсегда)!`);
    } else {
      toast.success(`Ключ выдан! +${earnedSouls} Душ начислено.`);
    }

    return order;
  };

  const spinRoulette = (caseId: string): { ok: boolean; drop?: RouletteDrop; error?: string } => {
    const c = ROULETTE_CASES.find((item) => item.id === caseId);
    if (!c) return { ok: false, error: 'Кейс не найден' };
    if (state.souls < c.costSouls) {
      return { ok: false, error: `Недостаточно Душ (нужно ${c.costSouls}, у вас ${state.souls})` };
    }

    const totalWeight = c.drops.reduce((acc, d) => acc + d.weight, 0);
    let roll = Math.random() * totalWeight;
    let chosen = c.drops[0];
    for (const drop of c.drops) {
      roll -= drop.weight;
      if (roll <= 0) {
        chosen = drop;
        break;
      }
    }

    setState((prev) => {
      let nextBalance = prev.balance;
      let nextSouls = prev.souls - c.costSouls;
      let nextPromo = prev.activeDiscountPromo;
      let nextOrders = prev.orders;
      let bonusAdded = 0;

      if (chosen.type === 'balance') {
        const val = Number(chosen.value);
        nextBalance += val;
        bonusAdded = val;
      } else if (chosen.type === 'souls') {
        nextSouls += Number(chosen.value);
      } else if (chosen.type === 'promo') {
        const p = PROMO_CODES[String(chosen.value)];
        if (p) nextPromo = p;
      } else if (chosen.type === 'key') {
        const now = new Date();
        nextOrders = [
          {
            id: 'DROP-' + Math.floor(1000 + Math.random() * 8999),
            productSlug: 'ghost-rob-run',
            productTitle: String(chosen.value).split(' · ')[0],
            planLabel: String(chosen.value).split(' · ')[1] || '1 день',
            quantity: 1,
            paidRub: 0,
            licenseKey: generateLicenseKey(),
            createdAt: now.toLocaleDateString('ru-RU'),
            expiresAt: new Date(now.getTime() + 86400000).toLocaleDateString('ru-RU'),
          },
          ...prev.orders,
        ];
      }

      return {
        ...prev,
        balance: nextBalance,
        souls: nextSouls,
        activeDiscountPromo: nextPromo,
        orders: nextOrders,
        rouletteHistory: [
          {
            id: 'RH-' + Date.now(),
            caseName: c.name,
            dropLabel: chosen.label,
            rarity: chosen.rarity,
            createdAt: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
          },
          ...prev.rouletteHistory.slice(0, 14),
        ],
        globalStats: {
          ...prev.globalStats,
          totalBonusRub: prev.globalStats.totalBonusRub + bonusAdded,
          totalCasesOpened: prev.globalStats.totalCasesOpened + 1,
        },
      };
    });

    return { ok: true, drop: chosen };
  };

  const addDemoSouls = (amount: number) => {
    setState((prev) => ({ ...prev, souls: prev.souls + amount }));
    toast.success(`+${amount} Душ зачислено на счёт`);
  };

  const simulateReferralPurchase = () => {
    const names = ['vortex_77', 'silent_fox', 'ghost_rider', 'killa_ua', 'mira_gg', 'apex_wolf'];
    const friend = names[Math.floor(Math.random() * names.length)];
    const orderRub = [950, 1500, 2500, 2900][Math.floor(Math.random() * 4)];
    const bonusRub = Math.round(orderRub * 0.05);

    setState((prev) => ({
      ...prev,
      balance: prev.balance + bonusRub,
      referrals: [
        {
          id: 'REF-' + Math.floor(100 + Math.random() * 900),
          friendName: friend,
          date: new Date().toLocaleDateString('ru-RU'),
          orderRub,
          bonusRub,
          status: 'credited',
        },
        ...prev.referrals,
      ],
      globalStats: {
        ...prev.globalStats,
        totalBonusRub: prev.globalStats.totalBonusRub + bonusRub,
      },
    }));
    toast.success(`Друг ${friend} оплатил заказ (${orderRub} ₽)! Вам начислено +${bonusRub} ₽.`);
  };

  const applyPartner = (platform: string, channelUrl: string, customCode: string) => {
    const cleanCode = (customCode || 'GHOST10').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    setState((prev) => ({
      ...prev,
      partner: {
        approved: true,
        platform,
        channelUrl,
        promoCode: cleanCode || 'GHOST10',
        referredCount: Math.max(prev.partner.referredCount, 54),
        turnoverUsd: Math.max(prev.partner.turnoverUsd, 620),
        availablePayoutRub: Math.max(prev.partner.availablePayoutRub, 14850),
      },
    }));
    toast.success('Заявка на медиа-партнёрство одобрена! Кабинет партнёра открыт.');
  };

  const requestPartnerPayout = (currency: 'RUB' | 'USD') => {
    if (state.partner.availablePayoutRub <= 0) {
      toast.error('Нет доступных средств для вывода');
      return;
    }
    const amount = state.partner.availablePayoutRub;
    setState((prev) => ({
      ...prev,
      partner: {
        ...prev.partner,
        availablePayoutRub: 0,
      },
    }));
    toast.success(
      currency === 'USD'
        ? `Заявка на вывод $${(amount / 92).toFixed(2)} отправлена в обработку!`
        : `Заявка на вывод ${amount.toLocaleString('ru-RU')} ₽ отправлена в обработку!`
    );
  };

  const enterGiveaway = () => {
    if (state.giveawayJoined) return;
    setState((prev) => ({
      ...prev,
      giveawayJoined: true,
      globalStats: {
        ...prev.globalStats,
        totalWinners: prev.globalStats.totalWinners,
      },
    }));
    toast.success('Вы зарегистрированы в ближайшем дропе Ghost!');
  };

  const toggleTelegramLink = () => {
    setState((prev) => {
      if (!prev.user) return prev;
      const nextLinked = !prev.user.telegramLinked;
      if (nextLinked) {
        toast.success('Telegram @GhostsHere привязан! Скидка TG5 (−5%) доступна.');
      }
      return {
        ...prev,
        user: { ...prev.user, telegramLinked: nextLinked },
        activeDiscountPromo: nextLinked ? PROMO_CODES.TG5 : prev.activeDiscountPromo,
      };
    });
  };

  return (
    <StoreContext.Provider
      value={{
        ...state,
        currentRank,
        nextRank,
        rankProgress,
        partnerTier,
        setLang,
        login,
        register,
        loginDemo,
        logout,
        activatePromo,
        clearActiveDiscountPromo,
        purchaseProduct,
        spinRoulette,
        addDemoSouls,
        simulateReferralPurchase,
        applyPartner,
        requestPartnerPayout,
        enterGiveaway,
        toggleTelegramLink,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
