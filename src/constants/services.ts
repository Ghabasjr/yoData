import type { Href } from 'expo-router';

export type ServiceKind =
  | 'airtime'
  | 'data'
  | 'electricity'
  | 'cable'
  | 'airtime2cash'
  | 'reward';

export type YoDataService = {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  kind: ServiceKind;
  route: Href;
};

export const QUICK_SERVICES: YoDataService[] = [
  {
    id: 'airtime',
    label: 'Airtime',
    shortLabel: 'Airtime',
    description: 'Buy airtime with 2% cashback',
    kind: 'airtime',
    route: '/airtime' as Href,
  },
  {
    id: 'data',
    label: 'Data',
    shortLabel: 'Data',
    description: 'Fast & affordable data bundles',
    kind: 'data',
    route: '/data' as Href,
  },
  {
    id: 'electricity',
    label: 'Electricity',
    shortLabel: 'Electricity',
    description: 'Prepaid & postpaid meter bills',
    kind: 'electricity',
    route: '/electricity' as Href,
  },
  {
    id: 'cable',
    label: 'Cable',
    shortLabel: 'Cable',
    description: 'DStv, GOtv & StarTimes',
    kind: 'cable',
    route: '/cable' as Href,
  },
  {
    id: 'airtime2cash',
    label: 'Airtime2Cash',
    shortLabel: 'Airtime2Cash',
    description: 'Convert airtime to wallet cash',
    kind: 'airtime2cash',
    route: '/airtime2cash' as Href,
  },
];

export const ALL_SERVICES: YoDataService[] = [
  ...QUICK_SERVICES,
  {
    id: 'reward',
    label: 'Rewards',
    shortLabel: 'Rewards',
    description: 'Cashback & referral payouts',
    kind: 'reward',
    route: '/(tabs)/reward' as Href,
  },
];

