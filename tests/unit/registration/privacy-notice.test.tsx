import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { PrivacyNotice } from "@/features/registration/sections/privacy-notice";

/**
 * The notice of privacy of the registration. The person reads what happens with
 * their information before they accept it, and the complete notice opens in a
 * dialog that they can close and return from without losing what they had typed
 * (FR-014).
 */
describe("the notice of privacy", () => {
  it("says what is collected and who sees it", () => {
    render(<PrivacyNotice accepted={false} onAcceptedChange={() => {}} />);

    expect(screen.getByText(/solo las personas de tu propia privada pueden verlos/)).toBeVisible();
    expect(screen.getByLabelText("Sí, acepto el aviso de privacidad")).toBeInTheDocument();
  });

  it("opens the complete notice in a dialog that can be closed", async () => {
    const user = userEvent.setup();

    render(<PrivacyNotice accepted={false} onAcceptedChange={() => {}} />);

    await user.click(screen.getByRole("button", { name: "Ver el aviso completo" }));

    const dialog = screen.getByRole("dialog");

    expect(dialog).toBeVisible();
    expect(dialog).toHaveTextContent(/texto provisional/i);

    await user.click(screen.getByRole("button", { name: "Cerrar el aviso" }));

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("names the private development in the complete notice", async () => {
    const user = userEvent.setup();

    render(
      <PrivacyNotice
        privateDevelopmentName="Privada Los Nogales"
        accepted={false}
        onAcceptedChange={() => {}}
      />
    );

    await user.click(screen.getByRole("button", { name: "Ver el aviso completo" }));

    expect(screen.getByRole("dialog")).toHaveTextContent("Privada Los Nogales");
  });

  it("says when the person accepts or unaccepts it", async () => {
    const user = userEvent.setup();
    const onAcceptedChange = vi.fn();

    render(<PrivacyNotice accepted={false} onAcceptedChange={onAcceptedChange} />);

    await user.click(screen.getByLabelText("Sí, acepto el aviso de privacidad"));

    expect(onAcceptedChange).toHaveBeenCalledWith(true);
  });

  it("says what the person has to do when the notice was not accepted", () => {
    render(
      <PrivacyNotice
        accepted={false}
        onAcceptedChange={() => {}}
        error="Acepta el aviso de privacidad para continuar con el registro."
      />
    );

    expect(screen.getByRole("alert")).toHaveTextContent(/acepta el aviso de privacidad/i);
  });
});
