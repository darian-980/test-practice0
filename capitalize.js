export function capitalize(word){
    const wordArray = word.split("");
    wordArray[0] = wordArray[0].toUpperCase();
    const convertedWord = wordArray.toString().replaceAll(",", "");
    return convertedWord;
}

// console.log(capitalize("test"));