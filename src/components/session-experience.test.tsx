import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionExperience } from "@/components/session-experience";

describe("SessionExperience", () => {
  it("marks the current theme and feeling with clear selected states", () => {
    render(<SessionExperience locale="zh" />);

    const selectedTheme = screen.getByRole("button", { name: /夜间焦虑/i });
    const unselectedTheme = screen.getByRole("button", { name: /失恋恢复/i });
    const selectedFeeling = screen.getByRole("button", { name: /紧绷/i });
    const unselectedFeeling = screen.getByRole("button", { name: /沉重/i });

    expect(selectedTheme).toHaveAttribute("aria-pressed", "true");
    expect(selectedFeeling).toHaveAttribute("aria-pressed", "true");
    expect(unselectedTheme).toHaveAttribute("aria-pressed", "false");
    expect(unselectedFeeling).toHaveAttribute("aria-pressed", "false");

    expect(selectedTheme).toHaveAttribute("data-selected", "true");
    expect(selectedFeeling).toHaveAttribute("data-selected", "true");
    expect(unselectedTheme).toHaveAttribute("data-selected", "false");
    expect(unselectedFeeling).toHaveAttribute("data-selected", "false");

    expect(selectedTheme.className).toContain("ring-2");
    expect(selectedFeeling.className).toContain("ring-2");
    expect(selectedTheme.className).toContain("bg-[var(--product-ink)]");
    expect(selectedTheme.className).toContain("text-[var(--product-bg)]");
    expect(selectedFeeling.className).toContain("bg-[var(--product-accent)]");
    expect(selectedTheme.querySelector("svg")).not.toBeNull();
    expect(selectedFeeling.querySelector("svg")).not.toBeNull();
  });
});
