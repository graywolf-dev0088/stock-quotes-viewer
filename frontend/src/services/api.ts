import axios from "axios";
import { Quote } from "../types";
import { getApiUrl } from "../utils/env";

const API_BASE = getApiUrl();


export interface QuoteResponse {
  company: string;
  symbol: string;
  quotes: Quote[];
}

export async function getQuotes(symbol: string, start: string, end: string, email: string): Promise<QuoteResponse> {
  const res = await axios.post<QuoteResponse>(`${API_BASE}/api/quotes`, {
    companySymbol: symbol,
    startDate: start,
    endDate: end,
    email
  });
  return res.data;
}
