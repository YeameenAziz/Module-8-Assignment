//1) Create an array: const fruits = ["Apple", "Banana", "Mango"];Add "Orange" using push().Remove the last element using pop().

const fruits = ["Apple", "Banana", "Mango"];
fruits.push("Orange");  //Add "Orange" using push().
console.log(fruits);

fruits.pop();  //Removed the last element using pop().
console.log(fruits);


//2)Array methods

const numbers = [10, 20, 30, 40, 50];
mapNumbers = numbers.map(num => num * 2); //Using map() to create a new array with each element multiplied by 2
console.log(mapNumbers);

filterNumbers = numbers.filter(num => num > 25); //Using filter() to create a new array with elements greater than 25
console.log(filterNumbers);


// 3) Create an object:

const student = {
name: "Rahim",
age: 22
};
console.log(Object.keys(student)); //Print all keys using Object.keys().

const hasAge = Object.hasOwn(student, "age"); //Check if the object has the property "age".
console.log(hasAge);


//4) Merge the following arrays using the spread operator:

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6]; 
const mergedArray = [...arr1, ...arr2];
console.log(mergedArray);

//5) Create a function that takes any number of arguments and returns their sum.

function SumOfAnyRandomNumbers(...numbers) {
    return numbers.reduce((acc, val) => acc + val, 0); //Using reduce() to sum up all the numbers in the array
}

const result = SumOfAnyRandomNumbers(10, 20, 30, 40);
console.log(result);

//6) Hoisting

console.log(a); 
var a = 10; 

//Result is undefined because of hoisting. Because of declaration of variable a is hoisted as it is printed first declared later. So, it is undefined.
