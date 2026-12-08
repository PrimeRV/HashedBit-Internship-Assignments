function PushAndPop(arr, newElement){
    arr.push(newElement);
    console.log(arr);
    arr.pop();
    return arr;
}

const fruits = ["Apple", "banana"];
const result = PushAndPop(fruits, "cherry");

console.log(result);