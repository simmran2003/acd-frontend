
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ValidationPanel from "./ValidationPanel";
import { findings } from "../../findings/findingData";

describe("ValidationPanel", () => {
  it("renders validation results when a report is available", () => {
    const report = findings.find(
      (finding) => finding.id === "BUG-001",
    )?.validationReport;

    render(<ValidationPanel report={report} />);

    expect(screen.getAllByText("Passed")).toHaveLength(5);

    expect(
      screen.getByText(
        "should return updated balance immediately after deposit",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText("should handle concurrent wallet deposits"),
    ).toBeInTheDocument();
  });

  it("renders an empty state when no report is available", () => {
    render(<ValidationPanel />);

    expect(
      screen.getByText(
        "Validation has not been performed for this finding yet.",
      ),
    ).toBeInTheDocument();
  });
});
