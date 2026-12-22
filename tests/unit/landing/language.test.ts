import { describe, expect, it } from "vitest";

import { landingContent } from "@/features/landing/content";

/**
 * The language of the interface: Mexican Spanish (principle X). The check looks for
 * the English words that would betray an untranslated string, and for the domain
 * vocabulary, which has one English term and one Spanish label.
 */
describe("the language of the landing page", () => {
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
    landingContent.clip.pauseLabel,
    landingContent.clip.resumeLabel,
    ...landingContent.groups.flatMap((group) => [
      group.title,
      group.description,
      ...group.features.flatMap((feature) => [feature.title, feature.description])
    ])
  ];

  it("carries no string in English", () => {
    const english = /\b(the|your|sign in|register|login|sign up|create account|dashboard)\b/i;

    for (const value of strings) {
      expect(value, "esta cadena no esta en espanol: " + value).not.toMatch(english);
    }
  });

  it("uses the words of the domain vocabulary as the constitution writes them", () => {
    const vocabulary = ["privada", "comité de vecinos", "residente", "cuota", "recibos"];

    const all = strings.join(" ").toLowerCase();
    for (const term of vocabulary) {
      expect(all).toContain(term);
    }
  });
});
