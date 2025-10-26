import { Request, Response } from 'express';
import { formSchema } from '../validators/formValidator';
import companies from '../data/companies.json';
import historical from '../data/historical.json';
import { sendEmail } from '../lib/email';

interface Quote {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export const getQuotes = async (req: Request, res: Response) => {
  try {
    const data = formSchema.parse(req.body);

    const company = companies.find((c) => c.Symbol === data.companySymbol);
    if (!company) {
      return res.status(400).json({ error: 'Invalid company symbol' });
    }

    const quotes: Quote[] = (historical as Record<string, Quote[]>)[data.companySymbol] || [];
    const filtered = quotes.filter(
      (q) => q.date >= data.startDate && q.date <= data.endDate
    );

    // Optional: simulate email sending (no SMTP credentials needed)
    await sendEmail(data.email, company.Name, data.startDate, data.endDate);

    return res.json({
      company: company.Name,
      symbol: data.companySymbol,
      quotes: filtered,
    });
  } catch (err: any) {
    return res.status(400).json({ error: err.message || 'Invalid request' });
  }
};
