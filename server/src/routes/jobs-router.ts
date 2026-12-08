import db from '@/database/db';
import { createFromDatabaseObject } from '@/job-helpers';
import { Router } from 'express';

const router = Router();

/**
 * GET /api/jobs
 * Retrieve a list of jobs
 * Response: JSON array of job objects
 */

router.get('/', async (req, res) => {
    const dbJobs = db.prepare('SELECT * FROM jobs ORDER BY publishdate DESC').all();
    console.log(dbJobs.length);
    const jobs = dbJobs.map((dbJob) => {
        return createFromDatabaseObject(dbJob);
    });
    res.send(jobs);
});

export default router;
