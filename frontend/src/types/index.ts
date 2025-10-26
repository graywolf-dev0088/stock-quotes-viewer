export interface Quote {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Company {
  Symbol: string;
  Name: string;
}

export interface QuoteResponse {
  company: string;
  symbol: string;
  quotes: Quote[];
}

export interface FormData {
  companySymbol: string;
  startDate: string;
  endDate: string;
  email: string;
}

export interface ValidationErrors {
  companySymbol?: string;
  startDate?: string;
  endDate?: string;
  email?: string;
  general?: string;
}
