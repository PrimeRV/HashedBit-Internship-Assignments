const students = [
    { name: "Ram",    scores: [80, 70, 60] },
    { name: "Mohan",  scores: [80, 70, 90] },
    { name: "Sai",    scores: [60, 70, 80] },
    { name: "Hemang", scores: [90, 90, 80, 80] }
];

let studentAverages = students.map(function(student) {

    let totalScore = student.scores.reduce(function(sum, score) {
        return sum + score;
    }, 0);

    let average = totalScore / student.scores.length;

    return { name: student.name, average: average };
});

console.log(studentAverages);
