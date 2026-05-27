import { CapitalGainsApiResponse } from '../types';

const mockCapitalGainsData: CapitalGainsApiResponse = {
  capitalGains: {
    stcg: {
      profits: 4049.48,
      losses: 32127.03,
    },
    ltcg: {
      profits: 0,
      losses: 0,
    },
  },
};

export const fetchCapitalGains = (): Promise<CapitalGainsApiResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockCapitalGainsData), 400);
  });
};
