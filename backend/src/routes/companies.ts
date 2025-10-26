import { Router } from 'express';
import { getCompanies } from '../controllers/companiesController';

const router = Router();

router.get('/', getCompanies);

export default router;
