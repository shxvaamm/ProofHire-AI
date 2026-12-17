import { Router } from 'express';
import { z } from 'zod';
import { deleteCandidate, updateCandidateStatus } from '../controllers/candidatesController.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';

const router = Router();
router.use(requireAuth);

const statusSchema = z.object({
  status: z.enum(['Evaluated', 'Shortlisted', 'Rejected']),
});

router.patch('/:candidateId/status', validateBody(statusSchema), updateCandidateStatus);
router.put('/:candidateId/status', validateBody(statusSchema), updateCandidateStatus);
router.delete('/:candidateId', deleteCandidate);

export default router;
