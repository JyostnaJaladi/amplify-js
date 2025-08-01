import { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // In a real app, you might fetch from a database or external service
  const flags = {
    newDashboard: process.env.ENABLE_NEW_DASHBOARD === 'true',
    advancedFilters: true,
    betaFeatures: checkUserBetaAccess(req), // Custom logic
    experimentalUI: false,
  };

  res.status(200).json(flags);
}

function checkUserBetaAccess(req: NextApiRequest): boolean {
  // Example: Check user ID, role, or other criteria
  const userId = req.headers['x-user-id'];
  return userId === 'beta-user-123';
}