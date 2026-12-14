import { describe, expect, it } from "vitest";
import { nextBox, orderForStudy } from "./leitner";

describe("nextBox", () => {
  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a card in box 4 answered wrong to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it("keeps a card in box 1 answered wrong in box 1", () => {
    expect(nextBox(1, false)).toBe(1);
  });
});

describe("orderForStudy", () => {
  const card = (id: string, box: number) => ({ id, box });

  it("shows the box-1 card first given cards in boxes 3, 1, 2", () => {
    const ordered = orderForStudy([card("c3", 3), card("c1", 1), card("c2", 2)]);
    expect(ordered.map((c) => c.box)).toEqual([1, 2, 3]);
    expect(ordered[0].id).toBe("c1");
  });

  it("includes every card exactly once and does not change the input", () => {
    const input = [card("a", 2), card("b", 1), card("c", 2), card("d", 5), card("e", 1)];
    const copy = [...input];
    const ordered = orderForStudy(input);
    expect(ordered.map((c) => c.id).sort()).toEqual(["a", "b", "c", "d", "e"]);
    expect(input).toEqual(copy);
  });

  it("shuffles cards within a box using the given random source", () => {
    const input = [card("a", 1), card("b", 1), card("c", 1), card("d", 2)];
    const alwaysZero = () => 0;
    const first = orderForStudy(input, alwaysZero).map((c) => c.id);
    const second = orderForStudy(input, alwaysZero).map((c) => c.id);
    expect(first).toEqual(second); // deterministic with a fixed source
    expect(first.slice(0, 3).sort()).toEqual(["a", "b", "c"]); // box 1 stays together
    expect(first[3]).toBe("d");
    expect(first.slice(0, 3)).not.toEqual(["a", "b", "c"]); // actually shuffled
  });

  it("returns an empty list for an empty deck", () => {
    expect(orderForStudy([])).toEqual([]);
  });
});
