import React from 'react';
import { useFeatureFlags } from '../contexts/FeatureFlagContext';
import { FeatureFlags } from '../flags';

interface FeatureToggleProps {
  flag: keyof FeatureFlags;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const FeatureToggle: React.FC<FeatureToggleProps> = ({ 
  flag, 
  children, 
  fallback = null 
}) => {
  const { isEnabled } = useFeatureFlags();
  
  return isEnabled(flag) ? <>{children}</> : <>{fallback}</>;
};