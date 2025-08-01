export const config = {
  enableCoolFeature: {
    description: 'Enable cool feature ✨',
  },
  showBetaUI: {
    description: 'Show beta user interface',
  },
};

export type FlagKey = keyof typeof config;
