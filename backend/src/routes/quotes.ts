import { Router } from 'express';
import { getQuotes } from '../controllers/quotesController';

const router = Router();

router.post('/', getQuotes);

export default router;
