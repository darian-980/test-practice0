import { analyzeArray } from "./analyzeArray.js";

test("submitting an array [1,8,3,4,2,6] will return an object with the values average: 4, min: 1, max: 8, length: 6", () => {
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    })
});