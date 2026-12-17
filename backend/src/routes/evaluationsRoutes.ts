import { Router } from 'express';
import { getEvaluationById, listEvaluations } from '../controllers/evaluationsController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);

router.get('/', listEvaluations);
router.get('/:evaluationId', getEvaluationById);

export default router;
