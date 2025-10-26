import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom';

import Chart from "../Chart";
import { Quote } from "../../types";

describe("Chart component", () => {
  it("renders without crashing and receives data", () => {
const quotes: Quote[] = [
  { date: "2023-01-01", open: 100, high: 110, low: 90, close: 105, volume: 1000 },
  { date: "2023-01-02", open: 105, high: 115, low: 95, close: 110, volume: 1200 },
];

    render(<Chart quotes={quotes} />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument();
  });
});
