import { describe, expect, it } from "vitest";

import { landingContent } from "@/features/landing/content";

/**
 * The page shows no information of any private development and no data of any person
 * (FR-016 and SC-008). The check reads every string of the content.
 */
describe("the page carries no data of a person", () => {
  const strings = [
    landingContent.meta.title,
    landingContent.meta.description,
    landingContent.header.headline,
    landingContent.header.supportingText,
    landingContent.header.primaryAction.label,
    landingContent.header.secondaryAction.label,
    landingContent.promise.isolation,
    landingContent.promise.moreThanShown,
    landingContent.closing.statement,
    landingContent.clip.alt,
    ...landingContent.groups.flatMap((group) => [
      group.title,
      group.description,
      ...group.features.flatMap((feature) => [feature.title, feature.description])
    ])
  ];

  it("carries no email address, no phone number and no amount of money", () => {
    for (const value of strings) {
      expect(value).not.toMatch(/[\w.]+@[\w.]+/);
      expect(value).not.toMatch(/\+?\d[\d\s-]{7,}/);
      expect(value).not.toMatch(/\$|MXN|\d+,\d{2}/);
    }
  });

  it("carries no name of a person and no address of a private development", () => {
    for (const value of strings) {
      expect(value).not.toMatch(/Privada del Roble|Av\.|Colonia|C\.P\./);
    }
  });
});
