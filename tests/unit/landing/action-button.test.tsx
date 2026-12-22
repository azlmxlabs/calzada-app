import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ActionButton } from "@/features/landing/actions/action-button";
import type { Action } from "@/features/landing/content";

/**
 * The action of the page: it is a real button that leads nowhere and asks for
 * nothing (FR-023).
 */
describe("the action of the page", () => {
  const action: Action = { label: "Registrar mi privada", kind: "primary", href: null };

  it("is rendered as a button and not as a link while the screens do not exist", () => {
    render(<ActionButton action={action} />);

    const button = screen.getByRole("button", { name: "Registrar mi privada" });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("type", "button");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("can be reached and pressed with the keyboard alone", async () => {
    const user = userEvent.setup();
    render(<ActionButton action={action} />);

    await user.tab();
    const button = screen.getByRole("button", { name: "Registrar mi privada" });
    expect(button).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(screen.getByRole("button", { name: "Registrar mi privada" })).toBeInTheDocument();
  });

  it("asks for nothing when it is pressed", async () => {
    const user = userEvent.setup();
    render(<ActionButton action={action} />);

    await user.click(screen.getByRole("button", { name: "Registrar mi privada" }));

    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
