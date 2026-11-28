
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ProposedFixPanel from "./ProposedFixPanel";
import { findings } from "../../findings/findingData";

describe("ProposedFixPanel", () => {
  it("renders proposed fix details when available", () => {
    const proposedFix = findings.find(
      (finding) => finding.id === "BUG-001",
    )?.proposedFix;

    render(<ProposedFixPanel proposedFix={proposedFix} />);

    expect(
      screen.getByText(/ensure read-after-write consistency/i),
    ).toBeInTheDocument();

    expect(screen.getByText("Awaiting review")).toBeInTheDocument();

    expect(screen.getByText("src/services/wallet.ts")).toBeInTheDocument();
  });

  it("renders an empty state when no proposed fix exists", () => {
    render(<ProposedFixPanel />);

    expect(
      screen.getByText(
        "No fix has been generated for this finding yet.",
      ),
    ).toBeInTheDocument();
  });
});
