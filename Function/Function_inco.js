function sayHello() {
  return "Hello World";
}

let greeting = sayHello();
console.log(greeting)


function sayHello() {
  return "Hello World";
}

let a = sayHello();
let b = sayHello();
let c = sayHello();
console.log(a,b,c)

function toCelsius(fahrenheit) {
  return (5/9) * (fahrenheit-32);
}

// Call the toCelcius() function
let value = toCelsius(77);
console.log(value)