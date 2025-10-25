let n;
n+="volvo"

console.log(n);

let umur = 25;

// let umur = Number(25) primitive Number

// let umur = new Number(25); DON'T USE NEW.

console.log(`${umur} tahun coli`)

// const person = [];
// person["firstname"] = "John";
// person["lastname"] = "Doe";
// person["age"] = 46;
// person.length
// console.log(person.length)


var person = {
  firstName : "John",
  lastName : "Doe", 
  id : 5566, 
  fullName : function(){
    return this.firstName + " " + this.lastName;
  }
}

console.log(person.fullName())

var car = {
  brand : "Porsche", 
  type : 911, 
  year : 2024, 

  fullCar : function(){
    return `${this.brand} ${this.type} is built in ${this.year}`;
  }
}

console.log(car.fullCar())

function hello(name) {
  console.log(`Hello ${name}`);
  console.log(`Welcome to javascript`);
}

var namagw = "Bryan";
hello(namagw);
