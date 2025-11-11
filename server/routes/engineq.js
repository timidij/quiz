import express from 'express';
import { getCompetencies, getSession } from '../controllers/engineqController.js';
const router = express.Router();

router.get('/competencies', getCompetencies);
router.get('/session', getSession);

export default router;