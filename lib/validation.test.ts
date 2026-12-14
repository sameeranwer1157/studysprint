import { describe, expect, it } from "vitest";
import { validateCard, validateDeck } from "./validation";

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

describe("validateCard", () => {
  it("accepts a normal card", () => {
    expect(validateCard({ front: "hola", back: "hello" })).toEqual({
      ok: true,
      value: { front: "hola", back: "hello" },
    });
  });

  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard({ front: "", back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects an empty back with 'Back is required'", () => {
    expect(validateCard({ front: "hola", back: "" })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("reports both errors when front and back are empty", () => {
    expect(validateCard({ front: "", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("treats whitespace-only front and back as empty", () => {
    expect(validateCard({ front: "  ", back: "\n\t" })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("trims front and back", () => {
    expect(validateCard({ front: "  hola ", back: " hello  " })).toEqual({
      ok: true,
      value: { front: "hola", back: "hello" },
    });
  });

  it("accepts exactly 200 characters on front and back", () => {
    expect(validateCard({ front: "a".repeat(200), back: "b".repeat(200) }).ok).toBe(true);
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ front: "a".repeat(201), back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "hola", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });
});
