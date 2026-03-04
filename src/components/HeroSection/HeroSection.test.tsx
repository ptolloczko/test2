import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HeroSection } from "./HeroSection";

const defaultProps = {
  heading: "Build something great",
  subheading: "A fast, responsive hero section.",
  ctaLabel: "Get started",
};

describe("HeroSection", () => {
  it("renders the heading", () => {
    render(<HeroSection {...defaultProps} />);
    expect(
      screen.getByRole("heading", { level: 1, name: defaultProps.heading })
    ).toBeInTheDocument();
  });

  it("renders the subheading", () => {
    render(<HeroSection {...defaultProps} />);
    expect(screen.getByText(defaultProps.subheading)).toBeInTheDocument();
  });

  it("renders a link when ctaHref is provided", () => {
    render(<HeroSection {...defaultProps} ctaHref="/signup" />);
    const link = screen.getByRole("link", { name: defaultProps.ctaLabel });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/signup");
  });

  it("renders a button when no ctaHref is provided", () => {
    render(<HeroSection {...defaultProps} />);
    expect(
      screen.getByRole("button", { name: defaultProps.ctaLabel })
    ).toBeInTheDocument();
  });

  it("calls onCtaClick when button is clicked", async () => {
    const onCtaClick = jest.fn();
    render(<HeroSection {...defaultProps} onCtaClick={onCtaClick} />);
    await userEvent.click(
      screen.getByRole("button", { name: defaultProps.ctaLabel })
    );
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  it("matches snapshot", () => {
    const { container } = render(<HeroSection {...defaultProps} />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
