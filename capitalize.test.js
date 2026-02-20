import { capitalize } from "./capitalize";

test("opera is Opera once capitalized", () => {
    expect(capitalize("opera")).toBe("Opera");
});

