
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import InvestigationPage from "./InvestigationPage";
import { findings } from "../../findings/findingData";

describe("InvestigationPage", () => {
  const finding = findings.find(
    (item) => item.id === "BUG-001",
  )!;

  it("renders finding details and investigation sections", () => {
    render(
      <InvestigationPage finding={finding} onBack={vi.fn()} />,
    );

    expect(
      screen.getByRole("heading", {
        name: "Wallet balance inconsistency",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("BUG-001")).toBeInTheDocument();
    expect(screen.getByText("payment-service")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Investigation progress",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("Execution flow")).toBeInTheDocument();
    expect(screen.getByText("Contributing factors")).toBeInTheDocument();

    expect(screen.getByText("Awaiting review")).toBeInTheDocument();
  });

  it("calls onBack when Back to findings is clicked", () => {
    const onBack = vi.fn();

    render(
      <InvestigationPage finding={finding} onBack={onBack} />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /back to findings/i,
      }),
    );

    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
