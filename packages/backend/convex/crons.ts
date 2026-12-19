import { cronJobs } from 'convex/server';

import { internal } from './_generated/api';

const crons = cronJobs();

// Keeps the landing page from running empty.
crons.interval('restart ended sample sales', { minutes: 5 }, internal.sampleData.restartEnded);

export default crons;
