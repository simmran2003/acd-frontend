
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import App from "./App";
import { getHealth, getOverview } from "./services/api";

vi.mock("./services/api", () => ({
  getOverview: vi.fn(),
  getHealth: vi.fn(),
}));

const mockOverview = {
  metrics: {
    total_repositories: 2,
    repositories_added_this_month: 2,
    active_scans: 0,
    confirmed_bugs: 1,
    fixes_merged: 0,
  },
  repository_health: {
    healthy: 2,
    needs_attention: 0,
    critical: 0,
  },
  recent_findings: [
    {
      id: "BUG-001",
      title: "Wallet balance inconsistency",
      repository: "payment-service",
      description: "Wallet balance is incorrectly calculated.",
      severity: "high",
      status: "under investigation",
      detected_at: new Date().toISOString(),
    },
  ],
  recent_activity: [],
};

describe("App navigation", () => {
  beforeEach(() => {
  vi.mocked(getOverview).mockResolvedValue(mockOverview);
  vi.mocked(getHealth).mockResolvedValue({
    status: "healthy",
    service: "acd-backend",
    });
  });

  it("opens an investigation when a dashboard finding is selected", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      await screen.findByRole("button", {
        name: "View finding: Wallet balance inconsistency",
      }),
    );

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
      await screen.findByRole("button", {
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
      await screen.findByRole("button", {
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
