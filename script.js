let questions = document.querySelector('p');
let input = document.querySelector('input');
let button = document.querySelector('button');
let score = document.querySelector("#score");
let display = document.querySelector("#display");
let countscore;
let questionsBox = {
 one: "1.What is the data type used for true/false values in Java script?",
 two: "2.Which CSS Property is used to align text at the center?",
 three: "3.Which function is used to traget an element by its ID in Java script??",
 four: "4.What does CSS stand for?",
 five: "5.Which property changes the background color of an element?",
 six: "6.Which operator checks both value and type equality?",
 sevean: "7.Which symbol are used to define an array in Javascript?",
 eight: "8.Which method is used to display output in the console?",
 nine: "9.Which property adds space outside the border of an element?",
 ten: "10.Which property makes text bold?"
}
questions.innerHTML = questionsBox.one;
button.addEventListener('click', () => {
 if (input.value == '') {
  alert("Enter the answer");

 }
 else if (input.value == 'Boolean' || input.value == 'boolean') {
  alert("true")
  questions.innerHTML = questionsBox.two;
  display.innerHTML = "️✅ CORRECT ANASWER"
  input.value = '';
  score.innerHTML = 1;

 }
 else if (input.value == 'text-align') {
  alert("true")
  display.innerHTML = "️✅ CORRECT ANASWER"
  questions.innerHTML = questionsBox.three;
  input.value = '';
  score.innerHTML = Number(score.innerHTML) + 1;

 }
 else if (input.value == 'getElementById()' || input.value == 'querySelector()') {
  alert("true");
  display.innerHTML = "️✅ CORRECT ANASWER"
  questions.innerHTML = questionsBox.four;
  input.value = '';
  score.innerHTML = Number(score.innerHTML) + 1;
  score.style.color = 'black';

 }
 else if (input.value == 'Cascading Style Sheets' || input.value == 'cascading style sheets') {
  alert("true");
  display.innerHTML = "️✅ CORRECT ANASWER"
  questions.innerHTML = questionsBox.five;
  input.value = '';
  score.innerHTML = Number(score.innerHTML) + 1;
  score.style.color = 'black';
 }
 else if (input.value == 'background-color') {
  alert("true")
  display.innerHTML = "️✅ CORRECT ANASWER"
  questions.innerHTML = questionsBox.six;
  input.value = '';
  score.innerHTML = Number(score.innerHTML) + 1;
  score.style.color = 'black';

 }
 else if (input.value == '===') {
  alert("true");
  display.innerHTML = "️✅ CORRECT ANASWER"
  questions.innerHTML = questionsBox.sevean;
  input.value = '';
  score.innerHTML = Number(score.innerHTML) + 1;
  score.style.color = 'black';

 }
 else if (input.value == '[]' || input.value == "[ ]") {
  alert("true");
  display.innerHTML = "️✅ CORRECT ANASWER"
  questions.innerHTML = questionsBox.eight;
  input.value = '';
  score.innerHTML = Number(score.innerHTML) + 1;
  score.style.color = 'black';

 }
 else if (input.value == 'console.log()') {
  alert("true");
  display.innerHTML = "️✅ CORRECT ANASWER"
  questions.innerHTML = questionsBox.nine;
  input.value = '';
  score.innerHTML = Number(score.innerHTML) + 1;
  score.style.color = 'black';

 }
 else if (input.value == 'margin') {
  alert("true");
  display.innerHTML = "️✅ CORRECT ANASWER"
  questions.innerHTML = questionsBox.ten;
  input.value = '';
  score.innerHTML = Number(score.innerHTML) + 1;
  score.style.color = 'black';

 }
 else if (input.value == 'font-weight') {
  alert("true");
  display.innerHTML = "️✅ CORRECT ANASWER"
  questions.innerHTML = questionsBox.ten;
  input.value = '';
  score.innerHTML = Number(score.innerHTML) + 1;
  score.style.color = 'black';

 }
 else {
  if (Number(score.innerHTML) > 0) {
   display.innerHTML = "❎ WORNG ANASWER"
   display.style.color = 'red';
   alert("flase")
   score.innerHTML = Number(score.innerHTML) - 1;
   score.style.color = 'red';
  } else {
   display.innerHTML = "❎ WORNG ANASWER"
   score.innerHTML = 0;
   score.style.color = 'red';
  }

 }


})

