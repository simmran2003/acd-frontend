
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Bug } from "lucide-react";
import MetricCard from "./MetricCard";

describe("MetricCard", () => {
  it("renders the metric information correctly", () => {
    render(
      <MetricCard
        title="Confirmed bugs"
        value="34"
        description="Requires attention"
        icon={Bug}
        iconColor="text-amber-400"
      />,
    );

    expect(screen.getByText("Confirmed bugs")).toBeInTheDocument();
    expect(screen.getByText("34")).toBeInTheDocument();
    expect(screen.getByText("Requires attention")).toBeInTheDocument();
  });
});
