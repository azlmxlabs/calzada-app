import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Input } from "@/components/ui/input";
import { Field } from "@/features/registration/form/field";

/**
 * The field of the form. Every field has a programmatic label, and the error is
 * announced and associated with its field, so that the technology that assists
 * the person reads the message with the field and not apart from it.
 */
describe("the field of the form", () => {
  it("names the field with a label", () => {
    render(
      <Field id="postalCode" label="Código postal" required>
        <Input id="postalCode" />
      </Field>
    );

    expect(screen.getByLabelText(/Código postal/)).toBeInTheDocument();
  });

  it("associates the help with the field", () => {
    render(
      <Field id="postalCode" label="Código postal" help="El código postal de la privada.">
        <Input id="postalCode" />
      </Field>
    );

    expect(screen.getByLabelText("Código postal")).toHaveAttribute(
      "aria-describedby",
      "postalCode-help"
    );
  });

  it("associates the error with the field", () => {
    render(
      <Field
        id="postalCode"
        label="Código postal"
        error="El código postal debe tener cinco dígitos."
      >
        <Input id="postalCode" />
      </Field>
    );

    expect(screen.getByLabelText("Código postal")).toHaveAttribute(
      "aria-describedby",
      "postalCode-error"
    );
    expect(screen.getByRole("alert")).toHaveTextContent("cinco dígitos");
  });

  it("associates the help and the error with the field", () => {
    render(
      <Field
        id="postalCode"
        label="Código postal"
        help="El código postal de la privada."
        error="El código postal debe tener cinco dígitos."
      >
        <Input id="postalCode" />
      </Field>
    );

    expect(screen.getByLabelText("Código postal")).toHaveAttribute(
      "aria-describedby",
      "postalCode-help postalCode-error"
    );
  });
});
