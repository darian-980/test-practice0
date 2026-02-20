import { calculator } from "./calculator";

test("5 + 4 is equal to 9", () => {
    const a = 5;
    const b = 4;
    expect(calculator.add(a,b)).toEqual(9)
})

test("10 - 4 is equal to 6", () => {
    const a = 10;
    const b = 4;
    expect(calculator.subtract(a,b)).toEqual(6);
})

test("6 / 3 is equal to 2", () => {
    const a = 6;
    const b = 3;
    expect(calculator.divide(a,b)).toEqual(2);
})

test("7 x 3 is equal to 21", () => {
    const a = 7;
    const b = 3;
    expect(calculator.multiply(a,b)).toEqual(21);
})