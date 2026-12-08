import ngBanks from 'ng-banks';

export type NigerianBank = {
  name: string;
  code: string;
  slug: string;
};

export type BankVerificationResult = {
  verified: boolean;
  accountName: string;
  accountNumber: string;
  bankCode: string;
};

export type RewardTransferPayload = {
  source: 'cashback' | 'referral';
  amount: number;
  accountNumber: string;
  accountName: string;
  bankCode: string;
  bankName: string;
  pin: string;
};

const PAYSTACK_RESOLVE_URL = process.env.EXPO_PUBLIC_PAYSTACK_RESOLVE_URL;
const PAYSTACK_TRANSFER_URL = process.env.EXPO_PUBLIC_PAYSTACK_TRANSFER_URL;

const NIGERIAN_FINTECH_BANKS: NigerianBank[] = [
  { name: 'OPay Digital Services Limited (OPay)', code: '999992', slug: 'paycom' },
  { name: 'PalmPay', code: '999991', slug: 'palmpay' },
  { name: 'Moniepoint MFB', code: '50515', slug: 'moniepoint-mfb-ng' },
  { name: 'Kuda Bank', code: '50211', slug: 'kuda-bank' },
  { name: 'Paystack-Titan', code: '100039', slug: 'titan-paystack' },
  { name: 'VFD Microfinance Bank', code: '566', slug: 'vfd' },
  { name: 'FairMoney Microfinance Bank', code: '51318', slug: 'fairmoney-microfinance-bank' },
  { name: 'Carbon', code: '565', slug: 'carbon' },
  { name: 'Sparkle Microfinance Bank', code: '51310', slug: 'sparkle-microfinance-bank' },
  { name: 'Rubies MFB', code: '125', slug: 'rubies-mfb' },
  { name: 'GoMoney', code: '100022', slug: 'gomoney' },
  { name: 'Paga', code: '100002', slug: 'paga' },
];

export function getNigerianBanks(): NigerianBank[] {
  const raw = ngBanks.getBanks();
  const baseBanks: NigerianBank[] = Array.isArray(raw)
    ? raw
        .filter((bank): bank is typeof bank & { code: string } => Boolean(bank.code))
        .map((bank) => ({
          name: bank.name,
          code: bank.code,
          slug: bank.slug,
        }))
    : [];

  const byCode = new Map<string, NigerianBank>();
  for (const bank of [...baseBanks, ...NIGERIAN_FINTECH_BANKS]) {
    if (!byCode.has(bank.code)) {
      byCode.set(bank.code, bank);
    }
  }

  return Array.from(byCode.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export async function resolvePaystackBankAccount(params: {
  accountNumber: string;
  bankCode: string;
}): Promise<BankVerificationResult> {
  const { accountNumber, bankCode } = params;
  const cleanNumber = accountNumber.replace(/\D/g, '');

  if (cleanNumber.length !== 10 || !bankCode) {
    throw new Error('Enter a valid 10-digit account number and select a bank');
  }

  if (PAYSTACK_RESOLVE_URL) {
    const response = await fetch(
      `${PAYSTACK_RESOLVE_URL}?account_number=${encodeURIComponent(cleanNumber)}&bank_code=${encodeURIComponent(bankCode)}`
    );
    const data = (await response.json()) as {
      status?: boolean;
      message?: string;
      data?: { account_name?: string; account_number?: string };
    };
    if (!response.ok || !data.status || !data.data?.account_name) {
      throw new Error(data.message ?? 'Could not verify bank account');
    }
    return {
      verified: true,
      accountName: data.data.account_name,
      accountNumber: data.data.account_number ?? cleanNumber,
      bankCode,
    };
  }

  // Local Paystack resolve fallback until backend endpoint is configured.
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    verified: true,
    accountName: 'ALIYU SHUAIBU',
    accountNumber: cleanNumber,
    bankCode,
  };
}

export async function transferRewardViaPaystack(
  payload: RewardTransferPayload
): Promise<{ reference: string }> {
  if (PAYSTACK_TRANSFER_URL) {
    const response = await fetch(PAYSTACK_TRANSFER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as {
      status?: boolean;
      message?: string;
      reference?: string;
    };
    if (!response.ok || !data.status) {
      throw new Error(data.message ?? 'Paystack transfer failed');
    }
    return { reference: data.reference ?? `PSK-${Date.now()}` };
  }

  await new Promise((resolve) => setTimeout(resolve, 400));
  return { reference: `PSK-${Date.now()}` };
}

