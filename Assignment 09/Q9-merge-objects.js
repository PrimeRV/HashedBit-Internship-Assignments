const personalInfo = {
    name: "Rohit",
    age: 21
};

const professionalInfo = {
    occupation: "Developer",
    company: "HashedBit"
};

function mergeObjects(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
}

console.log(mergeObjects(personalInfo, professionalInfo));
