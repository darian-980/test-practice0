import { caesarCipher } from "./caesarCipher";

test("'Hello, World!' with an offset of 3 with the cipher will be 'Khoor, Zruog!'", () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});