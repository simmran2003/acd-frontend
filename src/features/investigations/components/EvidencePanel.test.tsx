import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import EvidencePanel from "./EvidencePanel";
import { findings } from "../../findings/findingData";

describe("EvidencePanel", () => {
  it("renders evidence when available", () => {
    const evidence = findings.find(
      (finding) => finding.id === "BUG-001",
    )?.evidence;

    render(<EvidencePanel evidence={evidence} />);

    expect(
      screen.getByText(/start with a wallet balance/i),
    ).toBeInTheDocument();
  });

  it("renders an empty state when evidence is unavailable", () => {
    render(<EvidencePanel />);

    expect(
      screen.getByText(/evidence has not been collected/i),
    ).toBeInTheDocument();
  });
});