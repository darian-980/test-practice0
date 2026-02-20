const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

export function caesarCipher(mainString, offset) {
    const mainArray = mainString.split("");
    for (let i = 0; i < mainArray.length; i++) {
        if (checkAlphabet(mainArray[i])) {
            const upperCaseLater = upperCaseCheck(mainArray[i]);
            const index = matchLettertoIndex(mainArray[i].toLowerCase()) + offset;
            if (upperCaseCheck(mainArray[i])) {
                mainArray[i] = alphabet[fixOffset(index)].toUpperCase();
            }else{
                mainArray[i] = alphabet[fixOffset(index)];
            }

        }
    }
    const finalString = mainArray.join(""); //using join instead of replaceAll to preserve real commas
    return finalString;
}

function fixOffset(index) { //used to trim the offset if its too high for the array using remainder
    // const offsetCalc = Math.floor(index/alphabet.length); not used
    let offsetCalc;
    if (index > alphabet.length) {
        offsetCalc = index % alphabet.length;
        console.log("index is higher than 26, trimming to ", offsetCalc)
    } else {
        offsetCalc = index;
        console.log("index is lower than 26 -> fine, offset:", offsetCalc)
    }
    // console.log(offsetCalc);
    return offsetCalc;

}

function checkAlphabet(letter) {
    if (letter.match(/[a-z]/i)) {
        return true;
    } else {
        return false;
    }
}

function matchLettertoIndex(letter) {
    const index = alphabet.indexOf(letter);
    console.log("found index of letter:", letter + ":", index);
    return index;
}

function upperCaseCheck(letter) {
    if (letter === letter.toUpperCase()) {
        return true;
    } else {
        return false;
    }
}

console.log(caesarCipher('Hello, World!', 3));



