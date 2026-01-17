import { render, screen, fireEvent } from "@testing-library/react";
import BookingModal from "./BookingModal";

describe("BookingModal", () => {
  it("renders when open", () => {
    render(<BookingModal isOpen={true} onClose={() => {}} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
  });

  it("does not render when closed", () => {
    render(<BookingModal isOpen={false} onClose={() => {}} />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("calls onClose when close button is clicked", () => {
    const onClose = jest.fn();
    render(<BookingModal isOpen={true} onClose={onClose} />);
    fireEvent.click(screen.getByLabelText(/Close booking form/i));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("validates form fields", () => {
    render(<BookingModal isOpen={true} onClose={() => {}} />);
    const submitButton = screen.getByText(/Reserve Table/i);
    fireEvent.click(submitButton);
    expect(screen.getByLabelText(/Name/i)).toBeRequired();
    expect(screen.getByLabelText(/Email/i)).toBeRequired();
    expect(screen.getByLabelText(/Phone/i)).toBeRequired();
    expect(screen.getByLabelText(/Date/i)).toBeRequired();
    expect(screen.getByLabelText(/Time/i)).toBeRequired();
  });
});
