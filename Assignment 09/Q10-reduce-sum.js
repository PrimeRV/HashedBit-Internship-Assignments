const numbers = [10, 20, 30, 40, 50];

function sumArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

console.log(sumArray(numbers));
