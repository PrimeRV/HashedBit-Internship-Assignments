const students = {
    student1: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
    student2: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
    student3: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 }
};

let result = {};

Object.keys(students).forEach(function(studentName) {

    let subjectMarks = students[studentName];

    let marksArray = Object.values(subjectMarks);

    let totalMarks = marksArray.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);

    let average = totalMarks / marksArray.length;

    result[studentName] = { average: average };
});

console.log(result);