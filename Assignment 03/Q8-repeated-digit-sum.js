function repeatedDigitSum(num) {

    while (num >= 10) {
        let sum = 0;

        while (num > 0) {
            sum = sum + (num % 10);
            num = Math.floor(num / 10);
        }

        num = sum;
    }

    return num;
}

console.log(repeatedDigitSum(456));
console.log(repeatedDigitSum(999));
console.log(repeatedDigitSum(123));
console.log(repeatedDigitSum(49));
