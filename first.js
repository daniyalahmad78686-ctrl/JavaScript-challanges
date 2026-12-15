function sayHello() {
  console.log("Welcome to LaunchLab!");
}
sayHello();

function displayDate() {
  let currentYear = new Date().getFullYear();
  console.log(currentYear);
}
displayDate();

function showRules() {
  console.log("1. Aim for at least 30 minutes of daily coding to build muscle memory and keep problem - solving logic fresh.");
  console.log("2. Pick a single versatile language (like Python or JavaScript) and commit to it for several months instead of constantly switching between trending tools.");
  console.log("3. You do not need to memorize every command. Professional developers constantly look up documentation; the real skill is breaking a big problem into tiny, logical steps.");
}
showRules();

function greetUser(name) {
  console.log("Hello " + name)
}
greetUser("Daniyal");

function sumTwo(x, y) {
  console.log(x + y);
}
sumTwo(2, 3);

function repeatWords(word, n) {
  for (let i = 0; i < n; i++) {
    console.log(word);
  }
}
repeatWords("Hello", 3);

function getSquare(num) {
  return num * num;
}
let result = getSquare(5);
console.log(result);

function isAdult(age) {
  return age >= 18;
}
console.log(isAdult(18));

function getfullName(firstname, lastname) {
  return firstname + lastname;
}
console.log("Daniyal", "Ahmad");

function calcTax(ammount) {
  return ammount * 0.15;
}
console.log(calcTax(150));

function double(num) {
  return num * 2;
}
function triple(num) {
  return num * 3;
}
function sumDoubleAndTriple(num) {
  return double(num) + triple(num);
}
console.log(sumDoubleAndTriple(4));

function logAction() {
  console.log("Action Started");
}
function main() {
  logAction();
}
main();

function calculateCircleArea(radius) {
  function square(num) {
    return num * num;
  }
  let area = Math.PI * square(radius);
  return area;
}
console.log(calculateCircleArea(5));


function processArray(arr, actionFn) {
  let i = 0;
  while (i < arr.length) {
    actionFn(arr[i]);
    i++;
  }
}
processArray(["apple", "banana", "mango"], function (fruit) {
  console.log(fruit.toUpperCase());
});

function upperCase(str) {
  return str.slice(0, 3).toUpperCase();
}
console.log(upperCase("gujranwala"));
console.log(upperCase("lahore"));

function getLastElement(arr) {
  return arr[arr.length - 1];
}
console.log(getLastElement(["Lahore", "Gujranwala", "Islamabad"]));
console.log(getLastElement([10, 20, 30, 40]));

function getSubString(str) {
  return str.slice(2, 5)
}
console.log(getSubString("Gujranwla"));
console.log(getSubString("Lahore"));

function messyString(str) {
  return str[0].toUpperCase() + str.slice(1).toLowerCase();
}
console.log(messyString("javaScript is cool"));

function arrayFilter(arr) {
  return arr.filter((num) => num % 2 === 0);
}
console.log(arrayFilter([1, 2, 3, 4, 5, 6, 7, 8]));

function bankOperation(currentBalance, withdrawlAmount) {
  if (withdrawlAmount <= currentBalance) {
    const remainingBalance = currentBalance - withdrawlAmount;
    return "Sufficent balance:" + remainingBalance
  } else {
    return "Insufficient balance."
  }
}
console.log(bankOperation(5000, 2000));

function generateEmail(fullName) {
  let formattedName = fullName.toLowerCase().split(" ").join(".");
  return formattedName + "@launchlab.pk";
}
console.log(generateEmail("Hamza Naseer"));
console.log(generateEmail("Daniyal Ahmad"));

function filterLongStrings (arr) {
  return arr.filter((str) => str.length>5);
}
let cities = ["Lahore", "Islamabad", "Gujranwala", "Daska", "Okara"];
console.log(filterLongStrings(cities));