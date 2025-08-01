import React from 'react';
import { useFeatureFlags } from '../contexts/FeatureFlagContext';

export const FeatureFlagAdmin: React.FC = () => {
  const { flags, toggleFlag } = useFeatureFlags();

  return (
    <div className="feature-flag-admin">
      <h2>Feature Flags</h2>
      {Object.entries(flags).map(([flag, enabled]) => (
        <div key={flag} className="flag-control">
          <label>
            <input
              type="checkbox"
              checked={enabled}
              onChange={() => toggleFlag(flag as keyof typeof flags)}
            />
            {flag}: {enabled ? 'Enabled' : 'Disabled'}
          </label>
        </div>
      ))}
    </div>
  );
};