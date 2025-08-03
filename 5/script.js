// Starter examples (function output expectations are provided in README)

// Start coding here...

const makeMultiplier = factor => number => number * factor;

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

const makeGreeter = greeting => name => `${greeting}, ${name}!`;

const sayHi = makeGreeter("Hi");
const sayHello = makeGreeter("Hello");

const outputs = [
  `double(5) = ${double(5)}`,      
  `triple(4) = ${triple(4)}`,      
  sayHi("Mia"),                 
  sayHello("Liam")                 
];

document.getElementById("output").innerHTML = outputs.join("<br>");
