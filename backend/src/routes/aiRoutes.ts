import { Router } from 'express';
import {
  aiHealth,
  evaluateCandidate,
  generateQuestions,
  getEvaluation,
  parseResume,
} from '../controllers/aiController.js';
import { requireAuth } from '../middleware/auth.js';
import { resumeUpload } from '../services/resumeParserService.js';

const router = Router();
router.use(requireAuth);

router.get('/health', aiHealth);
router.post('/evaluate/:candidateId', evaluateCandidate);
router.get('/evaluations/:candidateId', getEvaluation);
router.post('/generate-interview-questions/:candidateId', generateQuestions);
router.post('/parse-resume', resumeUpload.single('resume'), parseResume);

export default router;
