const car = {
    brand: "Toyota",
    model: "Camry",
    year: 2022,
    color: "Black"
};

function getObjectKeys(obj) {
    return Object.keys(obj);
}

console.log(getObjectKeys(car));
