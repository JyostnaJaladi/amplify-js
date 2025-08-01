import React from 'react';
import { FeatureToggle } from './FeatureToggle';
import { useFeatureFlags } from '../contexts/FeatureFlagContext';

export const Dashboard: React.FC = () => {
  const { isEnabled } = useFeatureFlags();

  return (
    <div>
      <h1>Dashboard</h1>
      
      {/* Method 1: Using FeatureToggle component */}
      <FeatureToggle flag="newDashboard">
        <div>
            New Dashboard Available!!!
        </div>
      </FeatureToggle>
      
      {/* Method 2: Using hook directly */}
      {isEnabled('advancedFilters') && (
        <div>Filters Unlocked!!!</div>
      )}
      
      {/* Method 3: Conditional rendering with fallback */}
      <FeatureToggle 
        flag="experimentalUI" 
        fallback={<div>Currently all features are not available!!!</div>}
      >
        This is an Experimental UI!!! Development is still in progress.
      </FeatureToggle>
    </div>
  );
};