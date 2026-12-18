import { cronJobs } from 'convex/server';

import { internal } from './_generated/api';

const crons = cronJobs();

// Keeps the sample garage sales current (see sampleData.ts).
crons.interval(
  'refresh sample garage sales',
  { minutes: 15 },
  internal.sampleData.refresh,
);

export default crons;
