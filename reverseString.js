export function reverseString(word){
    const wordArray = word.split("");
    const reverseArray = wordArray.reverse();
    const reversedString = reverseArray.toString().replaceAll(",", "");
    return reversedString;
}

// console.log(reverseString("chrome"));