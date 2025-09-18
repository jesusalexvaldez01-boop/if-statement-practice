let age = 16;

if (age >= 18) {
  console.log("You can vote");
} else {
  let yearsLeft = 18 - age;
  console.log(`You can vote in ${yearsLeft} years`);
}

let age1 = 45;

if (age1 < 13) {
  console.log("Child ticket: $5");
} else if (age1 >= 13 && age1 <= 59) {
  console.log("Adult ticket: $10");
} else {
  console.log("Senior ticket: $7");
}

let birthYear = 1999;

if (birthYear >= 1901 && birthYear <= 2000) {
  console.log("Born in the 20th century");
} else if (birthYear >= 2001 && birthYear <= 2100) {
  console.log("Born in the 21st century");
} else {
  console.log("Outside 20th and 21st centuries");
}
