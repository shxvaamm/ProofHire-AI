import { Router } from 'express';
import { z } from 'zod';
import {
  createJob,
  deleteJob,
  getJobById,
  listJobs,
  updateJob,
} from '../controllers/jobsController.js';
import { createCandidate } from '../controllers/candidatesController.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';

const router = Router();
router.use(requireAuth);

const createJobSchema = z.object({
  title: z.string().min(3),
  department: z.string().optional(),
  description: z.string().min(20),
  requirements: z.array(z.string()).optional(),
  seniority: z.string().optional(),
});

const updateJobSchema = createJobSchema.partial().extend({
  status: z.enum(['open', 'closed', 'draft']).optional(),
});

const createCandidateSchema = z.object({
  github_username: z.string().min(1),
  resume_text: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
});

router.get('/', listJobs);
router.post('/', validateBody(createJobSchema), createJob);
router.get('/:jobId', getJobById);
router.put('/:jobId', validateBody(updateJobSchema), updateJob);
router.delete('/:jobId', deleteJob);
router.post('/:jobId/candidates', validateBody(createCandidateSchema), createCandidate);

export default router;
