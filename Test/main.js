// array methods

// -- mutating method
// ngerubah array aslinya.
const animals = ["pigs", "sheep"];
animals.push("cows");
console.log(animals)

// -- non mutating method
// gak ngerubah array aslinya, tp ngereturn array baru
const animals2 = animals.concat("chicken");
console.log(animals); // masih array original
console.log(animals2); //array ori + chicken

//Find Element

const arrayTest = [5, 12, 8, 130, 44];
console.log(arrayTest.at(2)) // output : 8
console.log(arrayTest.includes(8)) // ouput : true

const found = arrayTest.find((element) => element > 10)
console.log(found) // output : 12 (ngambil yg dari depan)

const found2 = arrayTest.findLast((element) => element >10);
console.log(found2); // output : 44 (ngambil yg dari belakang)

// sama juga kek FindIndex sama FindLastIndex


// kalo di .forEach gakbisa di break. pasti sampe akhir
// tapi bisa pake 2 parameter nya jadi bisa lgsg dpt index sm value nya sekaligus. 

// .forEach gabisa di break
const number = [1, 2, 3, 4, 5, 6]
number.forEach((num, index) => {
  console.log(`Element in index ${index} : ${num}`)
})

// for in bisa di break
for (const index in number) {
  if (number % 2 === 0) {
    console.log(`Element in index ${index} : ${number[index]} (USING FOR IN)`)
  } else {
    console.log(`ga bisa`)
    break;
  }

}

// for of bisa di break
for (const num of number) {
  if (num % 2 === 0) {
    console.log(`Element in value ${num} (USING FOR OF)`)
  } else {
    console.log(`Gabisa`)
    break;
  }

}

// mapping
const array = [1, 4, 9, 16]
const mapped = array.map((x) => x * 2);
console.log(array)
console.log(mapped)

//filter 
// punya array sesuatu, pake function tertentu buat ambil element tertentu
// beda sama find (ngambil yg pertama ato yg terakhir)
// kalo ini ngambil semua yang sesuai dengan ketentuan yang dibuat
// kegunaannya bisa utk auto complete, utk search kalo dari sisi client bisa pake filter ini

const words = ["spray", "elite", "ewewewew", "jsmemeqqq"]
const result = words.filter((word) => word.length > 6)
console.log(result)


// Reduce 
// ngereturn 1 value, jalanin semua liat array satu"
// lakukan sesuai dengan callback nya, 
// kegunaan utk fungsi aggregat.

const arr = [1, 2, 3, 4]
const initialValue = 0;
const sumWithInitial = arr.reduce((accumulator, currentValue) => accumulator + currentValue, initialValue)

console.log(sumWithInitial)

//group by
// kalo di mibd cmn bsa ngegroupby yg value nya sama, dsni bisa groupby yg gak hrs sama, 
// bisa masukin callback

// -- ECMA Script
// Standard utk JS, ECMA Script itu mirip JDK nya java.


/// ... bisa buat nge iterate array

const arr1 = [1, 2, 3, 4]
const arr2 = [5, 6, 7, 8]

const mergedArr = [...arr1, ...arr2]
console.log(mergedArr) // [1,2,3,4,5,6,7,8]

function add(a, b, c, d) {
  return a + b + c + d;
}

console.log(add(...arr1)) // 10

// Destructuring Operator
const number1 = [10, 20, 30];
const [first, ,second] = number1;

console.log(first) //10
console.log(second) //20

const person = { name: 'Alice', age: 20 };
const { name, age } = person;
console.log(name) // Alice
console.log(age) // 20

// nullish coalesccing operator
// cuma berlaku di null dan undefined

let x = null ?? "fallback" // "fallback"
let y = 0 ?? 42 // 0 (not replaced)

console.log(x)
console.log(y)

// optional Chaining

//instead of this
// if(user && user.profile & user.profile.email){
//   console.log(user.profile.email)
// }

// we write this
// console.log(user?.profile?.email)
