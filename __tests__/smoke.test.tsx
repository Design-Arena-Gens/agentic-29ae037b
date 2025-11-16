import { render, screen } from "@testing-library/react";
import React from "react";
import HomePage from "../app/page";

describe("HomePage", () => {
  it("renders hero headline", () => {
    render(<HomePage />);
    expect(screen.getByText(/agentic companion/i)).toBeInTheDocument();
  });
});
