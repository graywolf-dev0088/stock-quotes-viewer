import { useState } from "react";
import Form from "./components/Form";
import QuotesTable from "./components/QuotesTable";
import Chart from "./components/Chart";
import { Quote } from "./types";

function App() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [companyName, setCompanyName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(false);

  const handleQuotesReceived = (receivedQuotes: Quote[], company: string, sym: string) => {
    setQuotes(receivedQuotes);
    setCompanyName(company);
    setSymbol(sym);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg shadow-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Stock Quotes Viewer
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8 pb-8">
        {/* Form Section */}
        <div className="">
          <Form 
            onQuotesReceived={handleQuotesReceived}
            setLoading={setLoading}
            loading={loading}
          />
        </div>

        {/* Results Section */}
        <div className="w-5/7 mx-auto px-4 sm:px-6 lg:px-8 ">
          {quotes.length > 0 && (
            <div className="space-y-12">
              {/* Company Info Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {companyName}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 font-mono text-lg">
                      {symbol}
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold">
                    {quotes.length} Records
                  </div>
                </div>
              </div>

              {/* Chart Section */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                    Price Trend
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Historical Open and Close prices over time
                  </p>
                </div>
                <div className="h-96">
                  <Chart quotes={quotes} />
                </div>
              </div>

              {/* Table Section */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl py-6 ">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                    Historical Quotes
                  </h3>
                </div>
                <div className="h-1/4">
                  <QuotesTable quotes={quotes} />
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {quotes.length === 0 && !loading && (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 mb-4">
                <svg
                  className="w-10 h-10 text-blue-600 dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                No data to display
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Fill out the form above to view historical stock quotes
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg border-t border-slate-200 dark:border-slate-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-slate-600 dark:text-slate-400">
            © 2024 Stock Quotes Viewer. Built with React, TypeScript & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
