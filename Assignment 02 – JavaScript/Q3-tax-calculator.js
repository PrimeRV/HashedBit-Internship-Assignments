function findTax(salary) {
    let tax = 0;
    if (salary > 0 && salary <= 500000) {
        tax = salary * 0;
    }
    else if(1000000 >= salary && salary > 500000){
        tax = salary * 0.10;
    }
    else if(1500000 >= salary && salary > 1000000){
        tax = salary * 0.20;
    }else if(salary > 1500000){
        tax = salary * 0.30;
    }
    else{
        tax = 0;
    }
    return tax;
}

console.log(findTax(300000));
console.log(findTax(750000));
console.log(findTax(1200000));
console.log(findTax(2000000));