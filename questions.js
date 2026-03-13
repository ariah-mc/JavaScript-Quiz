const level1Questions = [
  {
    question:
      "What should appear at the start of a line defining something that may take on differnt values?",
    options: ["int", "let", "const", "def"],
    answer: 1,
  },
  {
    question:
      "Which array method adds an element to the beginning of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 3,
  },
  {
    question: "Which line will execute successfully in JavaScript",
    options: [
      "if 2 > 1: true, false;",
      'let logic = if (2 > 1) {"something, something, math"};',
      "let 2 > 1",
      "let biggest = ternary.max(2,1);",
    ],
    answer: 1,
  },
  {
    question:
      "Which array method removes an element from the beginning of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 2,
  },
  {
    question: "How do we access an Id in CSS?",
    options: [
      "Make sure it appears at the top of the file",
      "Append the ID name with a '#'",
      "Enclose the name with curly brackets",
      "Enclose the Id in parentheses",
    ],
    answer: 1,
  },
  {
    question:
      'In the line "const newThing = document.createElement("div");" what does "const" stand for?',
    options: ["construct", "constrain", "constant", "constituent"],
    answer: 2,
  },
  {
    question:
      "Select the correct form of a ternary expression to decide which value is larger",
    options: [
      "if 2 > 1: true, false;",
      'let bigger = 2 > 1 ? "yes, 2 is bigger than 1" : "2 is not bigger than 1";',
      "let 2 > 1",
      "let biggest = ternary.max(2,1);",
    ],
    answer: 1,
  },
  {
    question: "Select the correct form of a function definition in JavaScript",
    options: [
      "func doSomething() {...};",
      "let function = doSomething() {...};",
      "function doSomething() {...};",
      "function doSomething{} (...);",
    ],
    answer: 2,
  },
  {
    question: "Which array method removes an element from the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 1,
  },
  {
    question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0,
  },
  {
    question: "Which method will make a connection to something in the HTML?",
    options: [
      ".getElementById",
      "push()",
      ".connect(h2)",
      "JavaScript and HTML shouldn't interact",
    ],
    answer: 0,
  },
  {
    question: "Which keyword declares a variable that cannot be reassigned?",
    options: ["let", "var", "const", "static"],
    answer: 2,
  },
  {
    question: "Which symbol is used to select a class in CSS?",
    options: [".", "#", "*", "&"],
    answer: 0,
  },
  {
    question:
      "Which JavaScript method converts a string to all lowercase letters?",
    options: ["toLowerCase()", "lower()", "stringLower()", "makeLower()"],
    answer: 0,
  },

  {
    question: "Which HTML element is used to include JavaScript in a webpage?",
    options: ["<javascript>", "<script>", "<js>", "<code>"],
    answer: 1,
  },
  {
    question:
      "Which operator checks both value and type equality in JavaScript?",
    options: ["==", "!=", "===", "="],
    answer: 2,
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Manager",
      "Document Orientation Mode",
      "Display Object Method",
    ],
    answer: 0,
  },
  {
    question:
      "Which property changes the text inside an HTML element in JavaScript?",
    options: ["innerHTML", "textStyle", "elementText", "writeText"],
    answer: 0,
  },
];

const level2Questions = [
  {
    question:
      "Which array method creates a new array by applying a function to each element?",
    options: ["forEach()", "map()", "filter()", "reduce()"],
    answer: 1,
  },
  {
    question:
      "Which JavaScript method selects the first element matching a CSS selector?",
    options: [
      "getElementById()",
      "querySelector()",
      "getElementsByClassName()",
      "selectElement()",
    ],
    answer: 1,
  },
  {
    question: "Which method converts a JSON string into a JavaScript object?",
    options: [
      "JSON.stringify()",
      "JSON.parse()",
      "JSON.convert()",
      "JSON.object()",
    ],
    answer: 1,
  },
  {
  question: "Which JavaScript method returns the first element matching a CSS selector?",
  options: [
    "getElementById()",
    "getElementsByClassName()",
    "selectFirst()",
    "querySelector()"
  ],
  answer: 3
},
{
  question: "Which array method creates a new array containing only elements that pass a test function?",
  options: [
    "map()",
    "reduce()",
    "forEach()",
    "filter()"
  ],
  answer: 3
},
{
  question: "Which event fires when a user clicks an element?",
  options: [
    "onpress",
    "onmouse",
    "onselect",
    "onclick"
  ],
  answer: 3
},
{
  question: "Which operator is used for logical AND in JavaScript?",
  options: [
    "&&",
    "&",
    "AND",
    "||"
  ],
  answer: 0
},
{
  question: "Which method converts a JavaScript object into a JSON string?",
  options: [
    "JSON.parse()",
    "JSON.convert()",
    "JSON.objectify()",
    "JSON.stringify()"
  ],
  answer: 3
},
{
  question: "What will this expression return: Boolean('') ?",
  options: [
    "false",
    "null",
    "undefined",
    "true"
  ],
  answer: 0
},
{
  question: "Which of the following will correctly convert a string into a number?",
  options: [
    "parseString('5')",
    "convert('5')",
    "toNumber('5')",
    "Number('5')"
  ],
  answer: 3
}
];

const level3Questions = [
{
  question: "What will typeof null return in JavaScript?",
  options: [
    "null",
    "undefined",
    "number",
    "object"
  ],
  answer: 3
},
{
  question: "Which method executes a function once for each array element but returns nothing?",
  options: [
    "map()",
    "reduce()",
    "filter()",
    "forEach()"
  ],
  answer: 3
},
{
  question: "What will the expression [] + [] evaluate to?",
  options: [
    "0",
    "[]",
    "undefined",
    "'' (empty string)"
  ],
  answer: 3
},
{
  question: "Which keyword is used to handle errors in JavaScript?",
  options: [
    "error",
    "handle",
    "throwError",
    "catch"
  ],
  answer: 3
},
{
  question: "What does the 'this' keyword usually refer to inside a method of an object?",
  options: [
    "The global object",
    "The function itself",
    "The browser window",
    "The object that owns the method"
  ],
  answer: 3
},
{
  question: "Which array method reduces an array to a single value?",
  options: [
    "collapse()",
    "sum()",
    "aggregate()",
    "reduce()"
  ],
  answer: 3
},
{
  question: "Which method adds or removes elements at a specific position in an array?",
  options: [
    "splice()",
    "slice()",
    "append()",
    "insert()"
  ],
  answer: 0
},
{
  question: "What does event.preventDefault() do?",
  options: [
    "Stops event listeners from firing",
    "Deletes the event",
    "Stops an event from bubbling",
    "Stops the browser's default action"
  ],
  answer: 3
},
{
  question: "Which statement correctly declares an arrow function?",
  options: [
    "arrow myFunc => {}",
    "function => myFunc() {}",
    "let => myFunc()",
    "const myFunc = () => {}"
  ],
  answer: 3
},
{
  question: "What does the spread operator (...) do when used with arrays?",
  options: [
    "Copies or expands elements from one array into another",
    "Deletes array elements",
    "Sorts an array",
    "Converts arrays to strings"
  ],
  answer: 0
}
];

window.level1Questions = level1Questions;
window.level2Questions = level2Questions;
window.level3Questions = level3Questions;
