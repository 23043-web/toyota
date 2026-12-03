import { describe, expect, it } from "vitest";
import { z } from "zod";
import { readSignInForm } from "./auth";

function form(values: Record<string, string>) {
  const data = new FormData();
  Object.entries(values).forEach(([key, value]) => data.set(key, value));
  return data;
}

describe("readSignInForm", () => {
  it("accepts and trims a valid submission", () => {
    const result = readSignInForm(form({ email: "  ana@usine.fr ", password: "secret-1" }));
    expect(result.success).toBe(true);
    expect(result.data).toEqual({ email: "ana@usine.fr", password: "secret-1" });
  });

  it("reports both missing fields in French", () => {
    const result = readSignInForm(new FormData());
    expect(result.success).toBe(false);
    const errors = z.flattenError(result.error!).fieldErrors;
    expect(errors.email?.[0]).toBe("Saisissez votre adresse e-mail.");
    expect(errors.password?.[0]).toBe("Saisissez votre mot de passe.");
  });

  it("rejects a malformed e-mail with an example of the expected format", () => {
    const result = readSignInForm(form({ email: "ana", password: "x" }));
    expect(z.flattenError(result.error!).fieldErrors.email?.[0]).toMatch(/nom@entreprise\.fr/);
  });

  it("rejects an oversized password", () => {
    const result = readSignInForm(form({ email: "a@b.fr", password: "x".repeat(129) }));
    expect(result.success).toBe(false);
  });
});
