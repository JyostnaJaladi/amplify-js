import { config, FlagKey } from '../flags';

const flags: Record<FlagKey, boolean> = {
  enableCoolFeature: false,
  showBetaUI: false,
};

export function getFlags() {
  return flags;
}

export function setFlag(key: FlagKey, value: boolean) {
  flags[key] = value;
}
