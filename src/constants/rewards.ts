/**
 * Centralized cashback rates and quick-select presets for Airtime and Data purchases.
 */

export const CASHBACK_RATES = {
  airtime: 0.02, // 2% cashback
  data: 0.02, // 2% cashback
} as const;

export function calculateCashback(amount: number, rate: number): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    return '\u20A60.00';
  }
  const reward = amount * rate;
  return `\u20A6${reward.toFixed(2)}`;
}

export type AirtimePreset = {
  amount: string;
  cashback: string;
};

export const AIRTIME_QUICK_AMOUNTS: AirtimePreset[] = ['50', '100', '200', '500', '1000', '2000'].map(
  (amount) => ({
    amount,
    cashback: `${calculateCashback(Number(amount), CASHBACK_RATES.airtime)} Cashback`,
  })
);

export type DataPlanPreset = {
  id: string;
  bundle: string;
  validity: string;
  amount: string;
  cashback: string;
};

export const DATA_QUICK_PLANS: DataPlanPreset[] = [
  { id: '1gb', bundle: '1GB', validity: '30 Days', amount: '500' },
  { id: '2gb', bundle: '2GB', validity: '30 Days', amount: '1000' },
  { id: '3gb', bundle: '3GB', validity: '30 Days', amount: '1500' },
  { id: '5gb', bundle: '5GB', validity: '30 Days', amount: '2500' },
  { id: '10gb', bundle: '10GB', validity: '30 Days', amount: '5000' },
  { id: '20gb', bundle: '20GB', validity: '30 Days', amount: '10000' },
].map((plan) => ({
  ...plan,
  cashback: `${calculateCashback(Number(plan.amount), CASHBACK_RATES.data)} Cashback`,
}));

