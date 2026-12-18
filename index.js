console.log("Hello Devops Pipeline");
console.log("i learning devops pipeline");

console.log("this is for testing");

//add a function that add as many numbers as you want
function addNumbers(...numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

console.log("this adds numbers: ", addNumbers(1, 2, 3, 4, 5));
console.log("this adds numbers: ", addNumbers(1, 2, 3, 4, 5));
