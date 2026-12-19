import { cronJobs } from 'convex/server';

import { internal } from './_generated/api';

const crons = cronJobs();

// Keeps the landing page from running empty. Runs at midnight in Bali (UTC+8).
crons.daily(
  'restart ended sample sales',
  { hourUTC: 16, minuteUTC: 0 },
  internal.sampleData.restartEnded,
);

export default crons;
