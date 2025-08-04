'use client';

import { useState, useEffect } from 'react';

export function OAuthDebug() {
  const [envVars, setEnvVars] = useState<Record<string, string>>({});

  useEffect(() => {
    const vars = {
      'NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID': process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID || 'NÃO DEFINIDO',
      'NEXT_PUBLIC_META_ADS_CLIENT_ID': process.env.NEXT_PUBLIC_META_ADS_CLIENT_ID || 'NÃO DEFINIDO',
      'NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID': process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID || 'NÃO DEFINIDO',
      'NEXT_PUBLIC_APP_URL': process.env.NEXT_PUBLIC_APP_URL || 'NÃO DEFINIDO',
      'NODE_ENV': process.env.NODE_ENV || 'NÃO DEFINIDO'
    };
    setEnvVars(vars);
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h3 className="font-bold mb-2">🔍 Debug OAuth - Cliente</h3>
      <div className="space-y-1 text-sm">
        {Object.entries(envVars).map(([key, value]) => (
          <div key={key}>
            <span className="font-mono">{key}:</span> {value}
          </div>
        ))}
      </div>
    </div>
  );
} 