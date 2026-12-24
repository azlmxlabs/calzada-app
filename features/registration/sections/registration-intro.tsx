import { registrationContent } from "@/features/registration/content";

/**
 * The introduction of the registration.
 *
 * It says what the person is about to do before any field is filled in: they will
 * register their private development and they will be its first administrator
 * (FR-002).
 */
export function RegistrationIntro() {
  return (
    <section className="flex flex-col gap-2">
      <h1 className="text-heading-1 text-foreground">{registrationContent.intro.title}</h1>
      <p className="text-body text-muted-foreground">{registrationContent.intro.body}</p>
    </section>
  );
}
