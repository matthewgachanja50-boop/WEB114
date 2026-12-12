
  let __loopProtection = true;

  function disableLoopProtection() {
    __loopProtection = false;
  }

  const __loopProtector = (function () {
    const maxIterationsOverall = 1_000_000;

    let counter = 0;

    return function () {
      if (__loopProtection) {
        if (counter > maxIterationsOverall) {
          throw new Error('Infinite loop detected. You can deactivate this check by adding the following to the top of your code: disableLoopProtection();');
        }
        counter++;
      }
    }
  })()
"use strict";

//first create variables to track correct answers to questions
let score = 0;
const firstQuestion = "pokemon";
const secondQuestion = "yokai";
const thirdQuestion = "yokai";
const fourthQuestion = "pokemon";

//create structure foreach question
let answerFirst = prompt("Is this creature a pokemon or yokai?").toLowerCase();
//use function to find percent correct

function scorePercent(score) {
  return score / 4 * 100;
}

//grab users answer and compare to const
if (answerFirst === firstQuestion) {
  score += 1;
  alert("correct!");
  console.log(score);
} else {
  alert("Incorrect!");
}
let secondAnswer = prompt("Is this creature a pokemon or yokai?").toLowerCase();
if (secondAnswer === secondQuestion) {
  score += 1;
  alert("correct!");
  console.log(score);
} else {
  alert("Incorrect!");
}
let answerThird = prompt("Is this creature a pokemon or yokai?").toLowerCase();
if (answerThird === thirdQuestion) {
  score += 1;
  alert("correct!");
  console.log(score);
} else {
  alert("Incorrect!");
}
let answerFourth = prompt("Is this creature a pokemon or yokai?").toLowerCase();
if (answerFourth == fourthQuestion) {
  score += 1;
  alert("correct!");
  console.log(score);
} else {
  alert("Incorrect!");
}
// insert percent into function
let percent = scorePercent(score);
if (percent === 100) {
  alert(`perfect score`);
}
if (percent === 75) {
  alert(`almost perfect`);
}
if (percent === 50) {
  alert(`halfway there`);
}
if (percent === 0) {
  alert(`zero correct answers`);
}
// print the final result and percentage
alert(`${score} out of 4 or ${percent}% `);
//I built this project as a final test to asses the javascript skills i've gained thsi semester.
