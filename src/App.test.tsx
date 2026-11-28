
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import App from "./App";

describe("App navigation", () => {
  it("opens an investigation when a dashboard finding is selected", async () => {
    const user = userEvent.setup();

    render(<App />);

    const findingButton = screen.getByRole("button", {
      name: "View finding: Wallet balance inconsistency",
    });

    await user.click(findingButton);

    expect(
      screen.getByRole("heading", {
        name: "Wallet balance inconsistency",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Investigation progress"),
    ).toBeInTheDocument();
  });

  it("returns to the dashboard from an investigation", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", {
        name: "View finding: Wallet balance inconsistency",
      }),
    );

    await user.click(
      screen.getByRole("button", {
        name: "Back to findings",
      }),
    );

    expect(
      screen.getByRole("heading", {
        name: "Welcome back, Simmran",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Recent findings",
      }),
    ).toBeInTheDocument();
  });

  it("opens the Findings page when View all is selected", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", {
        name: "View all",
      }),
    );

    expect(
      screen.getByRole("heading", {
        name: "Findings",
      }),
    ).toBeInTheDocument();
  });
});
