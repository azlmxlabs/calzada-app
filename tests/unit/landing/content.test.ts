import { describe, expect, it } from "vitest";

import { landingContent } from "@/features/landing/content";

/**
 * The content of the page: what the visitor reads. The scenarios come from the
 * specification, written in plain language.
 */
describe("the content of the landing page", () => {
  it("says what the product is and who it serves", () => {
    expect(landingContent.header.headline.trim().length).toBeGreaterThan(0);
    expect(landingContent.header.supportingText).toContain("privada");
    expect(landingContent.header.supportingText).toContain("edificio departamental");
    expect(landingContent.header.supportingText).toContain("comité de vecinos");
    expect(landingContent.header.supportingText).toContain("residentes");
  });

  it("presents the three groups the product serves, each with at least one feature", () => {
    const ids = landingContent.groups.map((group) => group.id);

    expect(ids).toEqual(["administrator", "committee", "resident"]);

    for (const group of landingContent.groups) {
      expect(group.title.trim().length).toBeGreaterThan(0);
      expect(group.description.trim().length).toBeGreaterThan(0);
      expect(group.features.length).toBeGreaterThan(0);

      for (const feature of group.features) {
        expect(feature.title.trim().length).toBeGreaterThan(0);
        expect(feature.description.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("states the two promises of the page", () => {
    expect(landingContent.promise.isolation).toContain("privada");
    expect(landingContent.promise.moreThanShown).toContain("más de lo que");
  });

  it("names the two actions of the product", () => {
    expect(landingContent.header.primaryAction.label).toBe("Registrar mi privada");
    expect(landingContent.header.secondaryAction.label).toBe("Iniciar sesión");
    expect(landingContent.closing.primaryAction.label).toBe(
      landingContent.header.primaryAction.label
    );
    expect(landingContent.closing.secondaryAction.label).toBe(
      landingContent.header.secondaryAction.label
    );
  });

  it("describes the clip for a person who cannot see it", () => {
    expect(landingContent.clip.alt.trim().length).toBeGreaterThan(0);
    expect(landingContent.clip.pauseLabel.trim().length).toBeGreaterThan(0);
    expect(landingContent.clip.resumeLabel.trim().length).toBeGreaterThan(0);
    expect(landingContent.clip.poster).toMatch(/\.png$/);
    expect(landingContent.clip.src).toMatch(/\.mp4$/);
  });
});
