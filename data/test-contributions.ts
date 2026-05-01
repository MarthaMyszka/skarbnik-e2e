// Dane testowe składek.

export interface Contribution {
  name: string;
  transferTitle: string;
  description: string;
  amount: number;
  schoolYear: string;
}

export const testContribution: Contribution = {
  name: 'Artykuły testowe',
  transferTitle: 'Artykuły klasowe Kl.1 TEST',
  description: 'Składka testowa na artykuły',
  amount: 50,
  schoolYear: '2025-2026',
};
