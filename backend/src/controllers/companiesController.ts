import { Request, Response } from 'express';
import companies from '../data/companies.json';

export const getCompanies = (req: Request, res: Response) => {
  res.json(companies);
};
