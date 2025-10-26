import { useState, useEffect } from "react";
import { getQuotes } from "../services/api";
import { formSchema } from "../schemas/formSchema";
import { Company, Quote, ValidationErrors } from "../types";
import { getApiUrl } from "../utils/env";

interface FormProps {
  onQuotesReceived: (quotes: Quote[], companyName: string, symbol: string) => void;
  setLoading: (loading: boolean) => void;
  loading: boolean;
}

export default function Form({ onQuotesReceived, setLoading, loading }: FormProps) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [form, setForm] = useState({
    companySymbol: "",
    startDate: "",
    endDate: "",
    email: "",
  });
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    const apiUrl = getApiUrl();
    fetch(`${apiUrl}/api/companies`)
      .then((res) => res.json())
      .then(setCompanies)
      .catch(() => {
        setErrors({ general: "Failed to load companies list" });
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name as keyof ValidationErrors];
      delete newErrors.general;
      return newErrors;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Client-side validation
    const result = formSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: ValidationErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        fieldErrors[field as keyof ValidationErrors] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      setLoading(true);
      const data = await getQuotes(form.companySymbol, form.startDate, form.endDate, form.email);
      onQuotesReceived(data.quotes, data.company, data.symbol);
      setForm({ companySymbol: "", startDate: "", endDate: "", email: "" });
      setErrors({});
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || "Failed to fetch quotes. Please try again.";
      setErrors({ general: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex justify-center px-4">
      <div className="w-1/3">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border-slate-200 dark:border-slate-700 p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">
              Request Stock Quotes
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Get historical stock data in seconds
            </p>
          </div>

          {/* General Error */}
          {errors.general && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-lg">
              <div className="flex items-center justify-center">
                <svg className="w-5 h-5 text-red-600 dark:text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm font-medium text-red-800 dark:text-red-300">{errors.general}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6 min-h-[400px]">
            {/* Company Symbol */}
            <div className="pb-8">
              <label htmlFor="companySymbol" className="block text-base font-semibold text-slate-700 dark:text-slate-300 mb-10">
                Company Symbol <span className="text-red-500">*</span>
              </label>
              <select
                id="companySymbol"
                name="companySymbol"
                value={form.companySymbol}
                onChange={handleChange}
                className={`w-full px-4 py-3.5 text-base appearance-none rounded-lg border-2 rounded-lg bg-slate-50 dark:bg-slate-900 transition-all duration-200
                  ${errors.companySymbol 
                    ? "border-red-300 bg-red-50 dark:bg-red-900/20" 
                    : "border-slate-300 dark:border-slate-600"
                  } 
                  text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500`}
              >
                <option value="">Select a company...</option>
                {companies.map((c) => (
                  <option key={c.Symbol} value={c.Symbol}>
                    {c.Name} ({c.Symbol})
                  </option>
                ))}
              </select>
              {errors.companySymbol && (
                <p className="mt-1.5 text-sm !text-red-600 dark:text-red-400">
                  {errors.companySymbol}
                </p>
              )}
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Start Date */}
              <div>
                <label htmlFor="startDate" className="block text-base font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Start Date <span className="text-red-500">*</span>
                </label>
                <input
                  id="startDate"
                  name="startDate"
                  type="date"
                  value={form.startDate}
                  max={today}
                  onChange={handleChange}
                  className={`w-full px-4 py-3.5 text-base appearance-none rounded-lg border-2 bg-slate-50 dark:bg-slate-900 transition-all duration-200
                    ${errors.startDate 
                      ? "border-red-300 bg-red-50 dark:bg-red-900/20" 
                      : "border-slate-300 dark:border-slate-600"
                    } 
                    text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500`}
                />
                {errors.startDate && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                    {errors.startDate}
                  </p>
                )}
              </div>

              {/* End Date */}
              <div>
                <label htmlFor="endDate" className="block text-base font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  End Date <span className="text-red-500">*</span>
                </label>
                <input
                  id="endDate"
                  name="endDate"
                  type="date"
                  value={form.endDate}
                  max={today}
                  onChange={handleChange}
                  className={`w-full px-4 py-3.5 appearance-none text-base rounded-lg border-2 bg-slate-50 dark:bg-slate-900 transition-all duration-200
                    ${errors.endDate 
                      ? "border-red-300 bg-red-50 dark:bg-red-900/20" 
                      : "border-slate-300 dark:border-slate-600"
                    } 
                    text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500`}
                />
                {errors.endDate && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                    {errors.endDate}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-base font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className={`w-full h-28 px-4 py-3.5 appearance-none text-base rounded-lg border-2 bg-slate-50 dark:bg-slate-900 transition-all duration-200
                  ${errors.email 
                    ? "border-red-300 bg-red-50 dark:bg-red-900/20" 
                    : "border-slate-300 dark:border-slate-600"
                  } 
                  text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500`}
              />
              {errors.email && (
                <p className="mt-1.5 text-sm !text-red-600 dark:!text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                style={loading ? { backgroundColor: '#64748b' } : { backgroundColor: '#2563eb', transition: 'all 0.3s' }}
                onMouseEnter={(e) => { if (!loading) e.currentTarget.style.backgroundColor = '#1d4ed8'; }}
                onMouseLeave={(e) => { if (!loading) e.currentTarget.style.backgroundColor = '#2563eb'; }}
                className={`w-full py-3.5 appearance-none px-4 rounded-lg font-bold text-white shadow-lg transform transition-all duration-300 flex items-center justify-center space-x-2
                  ${loading ? "cursor-not-allowed" : "hover:shadow-xl hover:scale-[1.01] active:scale-[0.99]"}
                `}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-sm">Processing...</span>
                  </>
                ) : (
                  <>
                    {/* <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l3-3m0 0l3 3m-3-3v12" />
                    </svg> */}
                    <span className="text-sm">Submit Request</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
