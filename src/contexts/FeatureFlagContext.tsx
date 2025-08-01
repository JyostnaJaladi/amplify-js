import React, { createContext, useContext, useEffect, useState } from 'react';
import { FeatureFlags, defaultFlags } from '../flags';

interface FeatureFlagContextType {
  flags: FeatureFlags;
  toggleFlag: (flag: keyof FeatureFlags) => void;
  isEnabled: (flag: keyof FeatureFlags) => boolean;
}

const FeatureFlagContext = createContext<FeatureFlagContextType | undefined>(undefined);

export const FeatureFlagProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [flags, setFlags] = useState<FeatureFlags>(defaultFlags);

  useEffect(() => {
    // Load flags from various sources
    loadFeatureFlags();
  }, []);

  const loadFeatureFlags = async () => {
    try {
      // Option 1: Load from API
      const response = await fetch('/api/feature-flags');
      const serverFlags = await response.json();
      
      // Option 2: Load from localStorage (client-side override)
      const localFlags = localStorage.getItem('featureFlags');
      const parsedLocalFlags = localFlags ? JSON.parse(localFlags) : {};
      
      // Option 3: Load from environment variables
      const envFlags = {
        newDashboard: process.env.NEXT_PUBLIC_ENABLE_NEW_DASHBOARD === 'true',
        advancedFilters: process.env.NEXT_PUBLIC_ENABLE_ADVANCED_FILTERS === 'true',
        betaFeatures: process.env.NEXT_PUBLIC_ENABLE_BETA_FEATURES === 'true',
        experimentalUI: process.env.NEXT_PUBLIC_ENABLE_EXPERIMENTAL_UI === 'true',
      };

      // Merge flags with priority: local > server > env > default
      const mergedFlags = {
        ...defaultFlags,
        ...envFlags,
        ...serverFlags,
        ...parsedLocalFlags,
      };

      setFlags(mergedFlags);
    } catch (error) {
      console.error('Failed to load feature flags:', error);
    }
  };

  const toggleFlag = (flag: keyof FeatureFlags) => {
    const newFlags = { ...flags, [flag]: !flags[flag] };
    setFlags(newFlags);
    localStorage.setItem('featureFlags', JSON.stringify(newFlags));
  };

  const isEnabled = (flag: keyof FeatureFlags): boolean => {
    return flags[flag];
  };

  return (
    <FeatureFlagContext.Provider value={{ flags, toggleFlag, isEnabled }}>
      {children}
    </FeatureFlagContext.Provider>
  );
};

export const useFeatureFlags = () => {
  const context = useContext(FeatureFlagContext);
  if (!context) {
    throw new Error('useFeatureFlags must be used within a FeatureFlagProvider');
  }
  return context;
};