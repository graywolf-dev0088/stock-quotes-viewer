import { Quote } from "../types";

interface QuotesTableProps {
  quotes: Quote[];
}

export default function QuotesTable({ quotes }: QuotesTableProps) {
  const formatNumber = (num: number): string => {
    return num.toFixed(6);
  };

  const formatVolume = (vol: number): string => {
    return vol.toLocaleString('en-US');
  };

  const formatDate = (date: string): string => {
    return date;
  };

  return (
    <div className="overflow-x-auto w-full pb-8">
      <table className="w-full text-center divide-y divide-slate-200 dark:divide-slate-700 pb-8">
        <thead>
          <tr className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            {["Date", "Open", "High", "Low", "Close", "Volume"].map((header) => (
              <th
                key={header}
                className="px-6 py-4 text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-center"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
          {quotes.map((quote, index) => (
            <tr
              key={quote.date}
              className={`transition-colors duration-150 ${
                index % 2 === 0
                  ? "bg-white dark:bg-slate-800"
                  : "bg-slate-50 dark:bg-slate-900"
              } hover:bg-blue-50 dark:hover:bg-slate-700`}
            >
              <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-medium text-slate-900 dark:text-white text-center">
                {formatDate(quote.date)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-slate-900 dark:text-white text-center">
                {formatNumber(quote.open)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-green-600 dark:text-green-400 font-semibold text-center">
                {formatNumber(quote.high)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-red-600 dark:text-red-400 font-semibold text-center">
                {formatNumber(quote.low)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-slate-900 dark:text-white text-center">
                {formatNumber(quote.close)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-slate-600 dark:text-slate-400 text-center">
                {formatVolume(quote.volume)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
