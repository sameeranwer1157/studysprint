import { describe, expect, it } from "vitest";
import { validateDeck } from "./validation";

describe("validateDeck", () => {
  it("accepts a normal name", () => {
    expect(validateDeck({ name: "Spanish" })).toEqual({
      ok: true,
      value: { name: "Spanish" },
    });
  });

  it("rejects an empty name with 'Name is required'", () => {
    expect(validateDeck({ name: "" })).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("treats a whitespace-only name as empty", () => {
    expect(validateDeck({ name: "   " })).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("trims the name", () => {
    expect(validateDeck({ name: "  Spanish  " })).toEqual({
      ok: true,
      value: { name: "Spanish" },
    });
  });

  it("accepts a name of exactly 80 characters", () => {
    expect(validateDeck({ name: "a".repeat(80) }).ok).toBe(true);
  });

  it("rejects a name of 81 characters", () => {
    expect(validateDeck({ name: "a".repeat(81) })).toEqual({
      ok: false,
      errors: { name: "Name must be 80 characters or fewer" },
    });
  });
});
