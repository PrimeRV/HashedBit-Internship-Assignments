function correctfn(string, wrong, correct) {
    return string.replace(wrong, correct);
}

let sentence1 = "I love JavaScrip programming.";
console.log(correctfn(sentence1, "JavaScrip", "JavaScript"));

let sentence2 = "The whether is very nice today.";
console.log(correctfn(sentence2, "whether", "weather"));

let sentence3 = "She went to the libary to read books.";
console.log(correctfn(sentence3, "libary", "library"));
