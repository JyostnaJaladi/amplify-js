import { getFlags } from '../lib/flags';
import { FeatureFlagsPanel } from './feature-flags/FeatureFlagsPanel';

export default async function HomePage() {
  const flags = await getFlags();
  return (
    <main className="min-h-screen p-8 bg-gray-100 m-8">
      <h1 className="text-2xl font-bold mb-6">Feature Flags Demo 🚩</h1>
      <FeatureFlagsPanel flagList={flags} />
    </main>
  );
}
