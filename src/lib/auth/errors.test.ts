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

  it("lets a known code win over the HTTP status", () => {
    expect(authErrorMessage({ code: "invalid_credentials", status: 429 })).toBe(
      "Adresse e-mail ou mot de passe incorrect.",
    );
  });

  it("falls back to the rate-limit message for an unknown code with status 429", () => {
    expect(authErrorMessage({ code: "new_server_code", status: 429 })).toMatch(/Trop de tentatives/);
  });

  it("matches codes exactly, without case folding", () => {
    expect(authErrorMessage({ code: "INVALID_CREDENTIALS" })).toMatch(/Connexion impossible/);
  });

  it.each([{}, { code: "" }, { status: 500 }])("returns the generic message for %j", (error) => {
    expect(authErrorMessage(error)).toBe(
      "Connexion impossible pour le moment. Vérifiez votre réseau puis réessayez.",
    );
  });

  it.each(["toString", "constructor", "__proto__", "hasOwnProperty"])(
    "returns a French message, not an inherited property, for the code %s",
    (code) => {
      expect(authErrorMessage({ code })).toMatch(/Connexion impossible/);
      expect(authErrorMessage({ code, status: 429 })).toMatch(/Trop de tentatives/);
    },
  );

  it("never leaks unknown server messages", () => {
    const message = authErrorMessage({ code: "weird", message: "stack trace at db.internal" });
    expect(message).not.toMatch(/db\.internal/);
    expect(message).toMatch(/réessayez/);
  });
});
