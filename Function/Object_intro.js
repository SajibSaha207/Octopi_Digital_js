const car = {
  type: "Fiat",
  model: "500",
  color: "white"
};
console.log(car)

const person = new Object({
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
});
console.log(person)

let n1 = "firstName";
let n2 = "lastName";

let name = person[n2] + " " + person[n2];

console.log(name)