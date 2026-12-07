let indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
    "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
    "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
    "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

let vowels = ['A', 'E', 'I', 'O', 'U'];

let statesWithoutVowels = indianStates.filter(function(state) {
    return !vowels.includes(state[0]);
});

console.log("Original states count:", indianStates.length);
console.log("States after removing vowel-starting names:", statesWithoutVowels);
console.log("Remaining count:", statesWithoutVowels.length);
