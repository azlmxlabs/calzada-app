"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { submitRegistration } from "@/features/registration/actions/submit-registration";
import { registrationContent, type FieldContent } from "@/features/registration/content";
import { PrivacyNotice } from "@/features/registration/sections/privacy-notice";
import { registrationSchema, type RegistrationInput } from "@/lib/validation/registration";
import { Field } from "./field";

/**
 * The form of the registration.
 *
 * It uses the schema of the domain, the same one the server uses, so that what the
 * person sees and what the server accepts cannot drift apart (FR-006).
 */
const resolver: Resolver<RegistrationInput> = async (values) => {
  const result = registrationSchema.safeParse(values);

  if (result.success) {
    return { values: result.data, errors: {} };
  }

  const errors: Record<string, { type: string; message: string }> = {};

  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? "root");

    if (!errors[key]) {
      errors[key] = { type: issue.code, message: issue.message };
    }
  }

  return { values: {}, errors };
};

/** The field of the page, by its name, from the content module. */
function fieldOf(name: string): FieldContent {
  const found = registrationContent.fields.find((candidate) => candidate.name === name);

  if (!found) {
    throw new Error(`El campo ${name} no está en el contenido de la página.`);
  }

  return found;
}

export function RegistrationForm() {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<RegistrationInput>({
    resolver,
    mode: "onBlur",
    defaultValues: {
      privateDevelopmentName: "",
      kind: "private_development",
      postalCode: "",
      personName: "",
      email: "",
      password: "",
      privacyAccepted: false
    }
  });

  const privacyAccepted = useWatch({ control, name: "privacyAccepted" });
  const privateDevelopmentName = useWatch({ control, name: "privateDevelopmentName" });
  const nameField = fieldOf("privateDevelopmentName");
  const kindField = fieldOf("kind");
  const postalCodeField = fieldOf("postalCode");
  const personNameField = fieldOf("personName");
  const emailField = fieldOf("email");
  const passwordField = fieldOf("password");

  const onSubmit = handleSubmit(async (values) => {
    setMessage(null);

    const result = await submitRegistration(values);

    if (!result.ok) {
      if (result.error.field) {
        setError(result.error.field as keyof RegistrationInput, { message: result.error.message });
      } else {
        setMessage(result.error.message);
      }

      return;
    }

    router.push("/registro/confirmar");
  });

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6"
      data-testid="registration-form"
    >
      <Field
        id="privateDevelopmentName"
        label={nameField.label}
        help={nameField.help}
        error={errors.privateDevelopmentName?.message}
        required
      >
        <Input
          id="privateDevelopmentName"
          autoComplete="organization"
          maxLength={120}
          invalid={Boolean(errors.privateDevelopmentName)}
          aria-describedby={nameField.help ? "privateDevelopmentName-help" : undefined}
          {...register("privateDevelopmentName")}
        />
      </Field>

      <Field id="kind" label={kindField.label} help={kindField.help} required>
        <select
          id="kind"
          autoComplete="off"
          className="flex min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-body text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          {...register("kind")}
        >
          {kindField.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="postalCode"
        label={postalCodeField.label}
        help={postalCodeField.help}
        error={errors.postalCode?.message}
        required
      >
        <Input
          id="postalCode"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          placeholder={postalCodeField.placeholder}
          invalid={Boolean(errors.postalCode)}
          {...register("postalCode")}
        />
      </Field>

      <Field
        id="personName"
        label={personNameField.label}
        help={personNameField.help}
        error={errors.personName?.message}
        required
      >
        <Input
          id="personName"
          autoComplete="name"
          invalid={Boolean(errors.personName)}
          {...register("personName")}
        />
      </Field>

      <Field
        id="email"
        label={emailField.label}
        help={emailField.help}
        error={errors.email?.message}
        required
      >
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder={emailField.placeholder}
          invalid={Boolean(errors.email)}
          {...register("email")}
        />
      </Field>

      <Field
        id="password"
        label={passwordField.label}
        help={registrationContent.rules.password}
        error={errors.password?.message}
        required
      >
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          invalid={Boolean(errors.password)}
          {...register("password")}
        />
      </Field>

      <PrivacyNotice
        privateDevelopmentName={privateDevelopmentName}
        accepted={privacyAccepted}
        onAcceptedChange={(accepted) =>
          setValue("privacyAccepted", accepted, { shouldValidate: true })
        }
        error={errors.privacyAccepted?.message}
      />

      {message ? (
        <p role="alert" className="text-body-small text-destructive">
          {message}
        </p>
      ) : null}

      <div>
        <Button type="submit" disabled={isSubmitting} data-testid="registration-submit">
          {isSubmitting ? registrationContent.form.sending : registrationContent.form.submit}
        </Button>
      </div>
    </form>
  );
}
