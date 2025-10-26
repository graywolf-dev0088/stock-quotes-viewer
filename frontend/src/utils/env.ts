export const getApiUrl = (): string => {
  // Works in Vite
  if (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  // Works in Jest or Node
  if (process.env.VITE_API_URL) {
    return process.env.VITE_API_URL;
  }

  return "http://localhost:3001";
};
