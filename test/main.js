// let hey = document.getElementById('helloWorld');
// let btn1 = document.getElementById('btn1')
// let btn2 = document.getElementById('btn2')

// console.log(hey)
// console.log(hey.textContent)
// console.log(hey.innerHTML)


// btn1.addEventListener('click', function(){
//   hey.style.color = 'red'
//   btn1.style.color = 'red'
//   hey.innerHTML = "HHEHEEH"
// })

// btn2.addEventListener('click', function() {
//   hey.style.color = 'black'
//   btn1.style.color = 'black'
//   hey.innerHTML = "Hello World"
// });

// function changeColor(){
//   hey.style.color = 'red'
// }

function fA(name){
  console.log("Hello " + name)
}

function fB(callback){
  callback("World")
}

fB(fA)

function show(text){
  console.log(text)
}

function add(a,b,callback){
  let result = a + b;
  if(callback) callback (result);
  return result;
}

add(2,3,show)
