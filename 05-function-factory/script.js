function makeMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = makeMultiplier(2);
console.log(double(5));

const triple = makeMultiplier(3);
console.log(triple(4));

function makeGreeter(greeting) {
  return function (name) {
    return `${greeting}, ${name}!`;
  };
}

const sayHi = makeGreeter("Hi");
console.log(sayHi("Mia"));

const sayHello = makeGreeter("Hello");
console.log(sayHello("Alex"));