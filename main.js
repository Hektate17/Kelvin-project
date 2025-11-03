let myAge = 42;
// we declared of variable myAge and assigned it a value of 42

let earlyYears = 2;
// declared another variable earlyYears and assigned it to 2

earlyYears *= 10.5;
//we reasinged earlyYears by multiplying itself by 10.5

myAge -= 2;
// we reasigned my age by subtracting 2
let laterYears = myAge;
// declared a variable laterYears and assigned it to myage

laterYears *= 4;
//laterYears multiplied by 4 to get dog years

let myAgeInDogYears = (earlyYears + laterYears);
//declared a varieble myAgeInDogYears by adding earlyYears and laterYeaars

let myName = 'HECTOR';
myName = myName.toLowerCase();
//used built-in method .toLowerCase()

console.log(`My name is ${myName}. I am ${myAge} years old in human years which is ${myAgeInDogYears} in dog years.`);
