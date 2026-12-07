// Q4 - Count Vowels and Consonants
// Ignore spaces, numbers and special characters

let sentence = "JavaScript is a powerful programming language";

let vowelList = ['a', 'e', 'i', 'o', 'u'];
let vowelCount = 0;
let consonantCount = 0;

for (let i = 0; i < sentence.length; i++) {
    let char = sentence[i].toLowerCase();

    if (char >= 'a' && char <= 'z') {
        if (vowelList.includes(char)) {
            vowelCount++;
        } else {
            consonantCount++;
        }
    }
}

console.log("Sentence:", sentence);
console.log("Total Vowels:", vowelCount);
console.log("Total Consonants:", consonantCount);
