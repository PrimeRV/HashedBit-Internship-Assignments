function countWords(paragraph) {

    if (paragraph.trim() === '') {
        return 0;
    }

    let words = paragraph.trim().split(/\s+/);

    return words.length;
}

console.log(countWords("I love JavaScript"));
console.log(countWords("  Hello   World  "));
console.log(countWords("The quick brown fox jumps"));
console.log(countWords(""));
console.log(countWords("   "));
console.log(countWords("OneWord"));
