import { Router } from 'express';
import quotesRouter from './quotes';
import companiesRouter from './companies';

const router = Router();

router.use('/quotes', quotesRouter);
router.use('/companies', companiesRouter);

export default router;
