'use client';
import { config } from '../../flags';
import { useEffect, useState } from 'react';

export function FeatureFlagsPanel({flagList}) {
  const [flags, setFlags] = useState<Record<string, boolean>>(flagList);

  useEffect(() => {
    fetch('/api/flags')
      .then(res => res.json())
      .then(data => {
        setFlags(data);
      });
  }, []);

  const handleToggle = async (key: string) => {
    const newValue = !flags[key];
    await fetch('/api/toggle', {
      method: 'POST',
      body: JSON.stringify({ key, value: newValue }),
      headers: { 'Content-Type': 'application/json' },
    });
    setFlags(prev => ({ ...prev, [key]: newValue }));
  };

  return (
    <div className="space-y-4">
      {Object.entries(config).map(([key, def]) => (
        <div key={key} className="border p-4 rounded bg-white shadow">
          <div className="text-lg font-medium">{def.description}</div>
          <label className="flex items-center space-x-2 mt-2">
            <input
              type="checkbox"
              checked={flags[key]}
              onChange={() => handleToggle(key)}
            /> &nbsp;&nbsp;
            <span>{flags[key] ? 'Enabled' : 'Disabled'}</span>
          </label>
        </div>
      ))}
      <div className="mt-10">
        <br />
        <h2 className="text-xl font-semibold mb-2">App Content 👇</h2>
        <br />
        {flags.enableCoolFeature ? (
            <>
          <div className="p-4 bg-green-500 text-white rounded">🎉 Cool Feature is Enabled!</div>
          <br />
          </>
        ) : (
            <>
          <div className="p-4 bg-red-500 text-white rounded">❌ Cool Feature is Disabled</div>
          <br />
          </>
        )}

        {flags.showBetaUI ? (
          <><div className="mt-4 p-4 bg-blue-500 text-white rounded">🧪 Beta UI Enabled</div>
          <br /></>
        ): (
          <div className="p-4 bg-red-500 text-white rounded">❌ Beta UI is Disabled</div>  
        )}
      </div>
    </div>
  );
}

