
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import RootCausePanel from "./RootCausePanel";
import { findings } from "../../findings/findingData";

describe("RootCausePanel", () => {
  it("renders root cause analysis when available", () => {
    const analysis = findings.find(
      (finding) => finding.id === "BUG-001",
    )?.rootCauseAnalysis;

    render(<RootCausePanel analysis={analysis} />);

    expect(
      screen.getByText(/the wallet balance read is routed to a replica/i),
    ).toBeInTheDocument();

    expect(screen.getByText(/high confidence/i)).toBeInTheDocument();

    expect(
      screen.getByText("Execution flow"),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Contributing factors"),
    ).toBeInTheDocument();
  });

  it("renders an empty state when analysis is unavailable", () => {
    render(<RootCausePanel />);

    expect(
      screen.getByText(
        "Root cause analysis has not been generated yet.",
      ),
    ).toBeInTheDocument();
  });
});
