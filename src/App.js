import { useState } from 'react';

// Mock feature flags - in real app, these would come from a service like LaunchDarkly, Split, etc.
const FEATURE_FLAGS = {
  NEW_HEADER: true,
  BETA_FEATURE: false,
  DARK_MODE: true,
  PREMIUM_CONTENT: false
};

// Feature Flag Hook
const useFeatureFlag = (flagName) => {
  return FEATURE_FLAGS[flagName] || false;
};

// Components that use feature flags
const Header = () => {
  const showNewHeader = useFeatureFlag('NEW_HEADER');
  
  return (
    <header className={`p-4 ${showNewHeader ? 'bg-blue-600 text-white' : 'bg-gray-200 text-black'}`}>
      <h1 className="text-2xl font-bold">
        {showNewHeader ? '🚀 New Awesome Header!' : 'Old Header'}
      </h1>
    </header>
  );
};

const BetaFeature = () => {
  const showBetaFeature = useFeatureFlag('BETA_FEATURE');
  
  if (!showBetaFeature) return null;
  
  return (
    <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 my-4">
      <p className="text-yellow-700">🧪 This is a beta feature only visible when flag is enabled!</p>
    </div>
  );
};

const PremiumContent = () => {
  const showPremium = useFeatureFlag('PREMIUM_CONTENT');
  
  return (
    <div className="border rounded-lg p-4 my-4">
      <h3 className="text-lg font-semibold mb-2">Premium Content</h3>
      {showPremium ? (
        <div className="bg-green-100 p-3 rounded">
          <p className="text-green-800">💎 Exclusive premium content unlocked!</p>
          <p className="text-sm text-green-600 mt-1">Advanced analytics and insights available.</p>
        </div>
      ) : (
        <div className="bg-gray-100 p-3 rounded">
          <p className="text-gray-600">🔒 Premium content locked</p>
          <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm mt-2">
            Upgrade to Premium
          </button>
        </div>
      )}
    </div>
  );
};

// Admin panel to toggle flags (for demo purposes)
const FeatureFlagAdmin = () => {
  const [flags, setFlags] = useState(FEATURE_FLAGS);
  
  const toggleFlag = (flagName) => {
    const newFlags = { ...flags, [flagName]: !flags[flagName] };
    setFlags(newFlags);
    // Update the global flags object for demo
    Object.assign(FEATURE_FLAGS, newFlags);
    // Force re-render by updating state
    // window.location.reload();
  };
  
  return (
    <div className="bg-gray-50 p-4 rounded-lg my-4">
      <h3 className="font-semibold mb-3">🎛️ Feature Flag Admin (Demo)</h3>
      <div className="space-y-2">
        {Object.entries(flags).map(([flagName, isEnabled]) => (
          <div key={flagName} className="flex items-center justify-between">
            <span className="text-sm">{flagName}</span>
            <button
              onClick={() => toggleFlag(flagName)}
              className={`px-3 py-1 rounded text-xs font-medium ${
                isEnabled 
                  ? 'bg-green-500 text-white' 
                  : 'bg-red-500 text-white'
              }`}
            >
              {isEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Main App Component
export default function FeatureFlagsDemo() {
  const darkMode = useFeatureFlag('DARK_MODE');
  
  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-bold mb-4">Feature Flags Demo</h2>
          <p className="mb-6 text-gray-600">
            Toggle the flags below to see different features appear/disappear in real-time.
          </p>
          
          <FeatureFlagAdmin />
          
          <BetaFeature />
          
          <PremiumContent />
          
          {/* <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">How it works:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Feature flags control which features are visible</li>
              <li>• Toggle flags in admin panel to see changes</li>
              <li>• In production, flags come from external services</li>
              <li>• Enables A/B testing and gradual rollouts</li>
            </ul>
          </div> */}
        </div>
      </main>
    </div>
  );
}