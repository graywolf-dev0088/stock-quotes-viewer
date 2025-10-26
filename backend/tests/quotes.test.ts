import request from 'supertest';
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import quotesRouter from '../src/routes/quotes';

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/api/quotes', quotesRouter);

describe('POST /api/quotes', () => {
  it('should return 400 if required fields are missing', async () => {
    const res = await request(app).post('/api/quotes').send({});
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('should return filtered quotes for a valid request', async () => {
    const res = await request(app)
      .post('/api/quotes')
      .send({
        companySymbol: 'AAPL',       // must exist in companies.json
        startDate: '2023-01-01',
        endDate: '2023-01-31',
        email: 'test@example.com',
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.symbol).toBe('AAPL');
    expect(Array.isArray(res.body.quotes)).toBe(true);
    if (res.body.quotes.length > 0) {
      expect(res.body.quotes[0]).toHaveProperty('date');
      expect(res.body.quotes[0]).toHaveProperty('open');
      expect(res.body.quotes[0]).toHaveProperty('high');
      expect(res.body.quotes[0]).toHaveProperty('low');
      expect(res.body.quotes[0]).toHaveProperty('close');
      expect(res.body.quotes[0]).toHaveProperty('volume');
    }
  });
});
