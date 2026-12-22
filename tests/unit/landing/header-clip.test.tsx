import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { landingContent } from "@/features/landing/content";
import { HeaderClip } from "@/features/landing/video/header-clip";

/**
 * The clip of the header: it starts after the first interaction, it is silent, and it
 * can be paused with a visible control (FR-010, FR-011 and FR-009).
 */
describe("the clip of the header", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
      onchange: null
    }));
    Object.defineProperty(HTMLMediaElement.prototype, "play", {
      configurable: true,
      value: () => Promise.resolve()
    });
    Object.defineProperty(HTMLMediaElement.prototype, "pause", {
      configurable: true,
      value: () => {}
    });
  });

  it("shows the still image and no control before the first interaction", () => {
    render(<HeaderClip clip={landingContent.clip} />);

    const video = screen.getByTestId("header-clip") as HTMLVideoElement;
    expect(video).toHaveAttribute("poster", landingContent.clip.poster);
    // React writes the muted state as a property of the element, and some browsers
    // only read the property, so both are accepted here.
    expect(video.muted || video.hasAttribute("muted")).toBe(true);
    expect(video.loop || video.hasAttribute("loop")).toBe(true);
    expect(screen.queryByTestId("clip-pause")).not.toBeInTheDocument();
  });

  it("offers a visible control to pause it after the first interaction", async () => {
    const user = userEvent.setup();
    render(<HeaderClip clip={landingContent.clip} />);

    await user.click(document.body);

    const control = await screen.findByTestId("clip-pause");
    expect(control).toHaveTextContent("Pausar el clip");
  });

  it("lets the person start it again after it was paused", async () => {
    const user = userEvent.setup();
    render(<HeaderClip clip={landingContent.clip} />);

    await user.click(document.body);
    const control = await screen.findByTestId("clip-pause");

    await user.click(control);

    expect(await screen.findByText("Reanudar el clip")).toBeInTheDocument();
  });
});
