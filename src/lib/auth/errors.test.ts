import { describe, expect, it } from "vitest";
import { authErrorMessage } from "./errors";

describe("authErrorMessage", () => {
  it.each([
    ["invalid_credentials", "Adresse e-mail ou mot de passe incorrect."],
    ["email_not_confirmed", "Confirmez votre adresse e-mail avant de vous connecter."],
    ["user_banned", "Ce compte est suspendu. Contactez un administrateur."],
    ["over_request_rate_limit", "Trop de tentatives. Réessayez dans quelques minutes."],
  ])("maps %s", (code, message) => {
    expect(authErrorMessage({ code })).toBe(message);
  });

  it("maps an HTTP 429 without code to the rate-limit message", () => {
    expect(authErrorMessage({ status: 429 })).toMatch(/Trop de tentatives/);
  });

  it("never leaks unknown server messages", () => {
    const message = authErrorMessage({ code: "weird", message: "stack trace at db.internal" });
    expect(message).not.toMatch(/db\.internal/);
    expect(message).toMatch(/réessayez/);
  });
});
