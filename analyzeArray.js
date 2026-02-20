export function analyzeArray(array) {
    return {
        average: average(array),
        min: Math.min(...array),
        max: Math.max(...array),
        length: array.length
    }

}

function average(array) {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
        // console.log(array[i]);
    }
    const average = sum / array.length;
    return average;
}

// const object = new analyzeArray([1, 8, 3, 4, 2, 6]);
// console.log(object);