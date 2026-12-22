import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

/**
 * The linting of the project.
 *
 * The rules of the framework and of the typescript are applied, and the formatter is
 * left as the last one, so that the two never fight over the format.
 */
function flatten(config) {
  if (Array.isArray(config)) {
    return config;
  }
  if (config && Array.isArray(config.default)) {
    return config.default;
  }
  return [];
}

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "coverage/**",
      "public/media/**",
      "docs/design/screens/**",
      "remotion/out/**",
      ".agents/**",
      ".claude/**"
    ]
  },
  ...flatten(nextCoreWebVitals),
  ...flatten(nextTypescript),
  prettier
];

export default eslintConfig;
