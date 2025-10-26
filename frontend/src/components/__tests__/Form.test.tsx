import { render, screen, fireEvent } from "@testing-library/react";
import Form from "../Form";

describe("Form component", () => {
  const mockOnQuotesReceived = jest.fn();
  const mockSetLoading=jest.fn()
  const mockLoading = false
  beforeEach(() => {
    mockOnQuotesReceived.mockClear();
    render(
    <Form 
      onQuotesReceived={mockOnQuotesReceived} 
      setLoading={mockSetLoading}
      loading={mockLoading}
    />
  );
  });

  it("renders all input fields", () => {
    expect(screen.getByLabelText(/Company Symbol/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Start Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/End Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
  });

  it("shows error if fields are empty", () => {
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(screen.getByText(/All fields are required/i)).toBeInTheDocument();
  });
});
