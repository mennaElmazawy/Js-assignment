// =========================== A. Part 1:Coding Questions============================

// Q1: Convert the string "123" to a number and add 7.

// let string = "123";
// let result = Number(string) + 7;
// console.log(result);

// ================================================================

// Q2: Check if the given variable is falsy and return "Invalid" if it is.

// function checkValue(value) {
//     if (!value) {
//         return "Invalid";
//     }else{
//         return "Valid";
//     }
// }
// console.log(checkValue(0));

// Another way:
// function checkValue(value) {
//     var result = value ? "Valid" : "Invalid";
//     return result;
// }
// console.log(checkValue(0));

// ================================================================

// Q3: Use for loop to print all numbers between 1 and 10, skipping even numbers using continue.

// for (let i = 1; i <= 10; i++) {
//     if (i % 2 == 0) {
//         continue;
//     }
//     console.log(i);

// }

// ================================================================

// Q4: Create an array of numbers and return only the even numbers using filter method.

// let numbers = [1, 2, 3, 4, 5];
// let evenNumbers = numbers.filter(num=> num % 2 == 0);
// console.log(evenNumbers);

// ================================================================

// Q5: Use the spread operator to merge two arrays, then return the merged array.

// function mergeArrays(arr1, arr2) {
//     let mergedArray=[...arr1, ...arr2];
//     return mergedArray;
// }
// console.log(mergeArrays([1,2,3], [4,5,6]));

// ================================================================

// Q6: Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday).

// function getDayName(dayNum) {
//     switch (dayNum) {
//         case 1:
//             return ("Sunday");
//         case 2:
//             return ("Monday");
//         case 3:
//             return ("Tuesday");
//         case 4:
//             return ("Wednesday");
//         case 5:
//             return ("Thursday");
//         case 6:
//             return ("Friday");
//         case 7:
//             return ("Saturday");
//         default:
//             return ("Invalid day number");
//     }
// }

// console.log(getDayName(2));

// Another way:

// var dayName = "";
// function getDayName(dayNum) {
//     switch (dayNum) {
//         case 1:
//             dayName = "Sunday";
//             break;
//         case 2:
//             dayName = "Monday";
//             break;
//         case 3:
//             dayName = "Tuesday";
//             break;
//         case 4:
//             dayName = "Wednesday";
//             break;
//         case 5:
//             dayName = "Thursday";
//             break;
//         case 6:
//             dayName = "Friday";
//             break;
//         case 7:
//             dayName = "Saturday";
//             break;
//         default:
//             dayName = "Invalid day number";
//     }
//     return dayName;
// }

// console.log(getDayName(2));

// ================================================================

// Q7:Create an array of strings and return their lengths using map method.

// let stringsArray= ["a", "ab", "abc"];
// let lengthsArray= stringsArray.map(ele => ele.length);
// console.log(lengthsArray);

// ================================================================

// Q8: Write a function that checks if a number is divisible by 3 and 5.

// function isDivisable (num){
//     if(num %3 ==0 && num %5==0){
//         return ("Divisible by both");
//     } else {
//         return ("Not Divisible by both");
//     }
// }
// console.log(isDivisable(15));

// ================================================================

// Q9: Write a function using arrow syntax to return the square of a number.

//  let squareNumber = num => num * num;
//     console.log(squareNumber(5));

// ================================================================

// Q10: Write a function that destructures an object to extract values and returns a formatted string.

// const person = { name: 'John', age: 25 };

// function formatingObject(object) {
//     const { name, age } = object;
//     return `'${name} is ${age} years old'`;
// }

// console.log(formatingObject(person));

// ================================================================

// Q11: Write a function that accepts multiple parameters (two or more) and returns their sum.

// function sumNumbers(...nums) {
//     let sum = 0;
//     for (let i = 0; i < nums.length; i++) {
//         sum += nums[i];
//     }
//     return sum;
// }

// console.log(sumNumbers(1, 2, 3, 4, 5));

// Another way:

// function sumNumbers(num1=0,num2=0,num3=0,num4=0,num5=0,num6=0,num7=0) {
//     let sum = num1 + num2 + num3 + num4 + num5 + num6 + num7;
//     return sum;
// }
// console.log(sumNumbers(1, 2, 3, 4, 5));

// ================================================================

// Q12: Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.
// function promiseFunction() {
//     return new Promise((resolve) => {
//         setTimeout(() => {

//             resolve('Success');

//         }, 3000);
//     });
// }

// async function callPromise() {
//     try {
//         const message = await promiseFunction();
//         console.log(message);
      

//     } catch (error) {
//         console.log("error:", error);
        

//     }
// }

// callPromise();


// ================================================================

// Q13: Write a function to find the largest number in an array.

// function findLargestNumber(array) {
//    let arraySorted = [...array].sort((a, b) => b - a);
//    return arraySorted[0];
// }


// console.log(findLargestNumber([1, 3, 7, 2, 4]));


// Another way:

// function findLargestNumber(array) {
//     let largestNumber = array[0];
//     for (let num of array){
//         if (num > largestNumber){
//             largestNumber = num;
//         }

//     }
//     return largestNumber;
// }

// console.log(findLargestNumber([1, 3, 7, 2, 4]));

// ================================================================

//  Q14: Write a function that takes an object and returns an array containing only its keys.

// function getObjectKeys(obj) {
//     let keysArray = [];
//     for (let key in obj) {
//         keysArray.push(key);

//     }
//     return keysArray;

// }

// console.log(getObjectKeys({ name: "John", age: 30 }));


// ================================================================

//  Q15: Write a function that splits a string into an array of words based on spaces.

// function splitString(string) {
//     let arrayOfWords = string.split(" ");
//     return arrayOfWords;
// }

// console.log(splitString("The quick brown fox"));

// ================================================================

// ======================= B. Part 2: Essay Questions =======================

// Q1: What is the difference between forEach and for...of? When would you use each?


//        forEach                                         |           for...of

//   - Method called on an array (array method)           |   - A loop construct, not a method, works with any iterable
//   -Executes a callback function for each element.      |   - Iterates over iterable (arrays, strings, object)
//   - Cannot be broken out of with break or return.      |   - Can use break or return.
//   -Doesn’t work with async/await in the expected way.  |   - Works well with async/await.
//   - Does not return a new array.                       |   - Can return new arrays if needed.
//   -can pass a second argument for thisArg              |   - No thisArg parameter.
//   -syntax: array.forEach(callback)                     |   - syntax: for (const element of iterable) { ... }
//   example: const arr = [1, 2, 3];                      |     example: const arr = [1, 2, 3];
//            arr.forEach((item) => {                     |            for (const item of arr) {
//             console.log(item);                         |               console.log(item);
//           });                                          |             }

//  call back function has three positional parameters:   |
//  item, index, array                                    |

//**Used when 1. you want to perform an action for each   |  **Used when 1. you need more control over iteration.
//    element without creating a new array                |     
//   2. You want short, simple iteration.                 |  2. You are iterating over non-array iterables .
//   3. You don’t need async/await.                       |  3. You need to work with async/await.
//   4. You don’t need to break/continue.                 |  4. You need break, continue, or return.    
//   5. You want a more “functional” style.               |  5. You want more traditional, readable control flow.


// ================================================================

// Q2:What is hoisting and what is the Temporal Dead Zone (TDZ)?

// Hoisting is a JavaScript default behavior where variable and function declarations
// are moved to the top of their containing scope during the compilation phase before the code is executed. 
// This means that you can use variables and functions before they are declared in the code.
// However, only the declarations are hoisted, not the initializations.
// if you declare a variable using var, it is hoisted and initialized with undefined until assigned a value.,
// while let and const declarations are hoisted but not initialized, leading to the Temporal Dead Zone (TDZ).
// Meaning: The block of code is aware of the variable, but it cannot be used until it has been declared.
// Using  let and const variable before it is declared will result in a ReferenceError.
// The variable is in a "temporal dead zone" from the start of the block until it is line of declaration is reached.
// example:

// console.log(a);  undefined (hoisted and initialized with undefined)
// var a = 5;
// console.log(b);  ReferenceError: Cannot access 'b' before initialization(hoisted but not initialized → TDZ)
// let b = 10;
// console.log(c);  ReferenceError: Cannot access 'c' before initialization(hoisted but not initialized → TDZ)
// const c = 15;
// sayHello(); Function declarations are fully hoisted, so you can call them before they appear.
// function sayHello() {
//   console.log("Hello!");
// }
// sayHello();  TypeError: sayHello is not a function because Only the variable sayHello is hoisted, initialized as undefined, calling it as a function fails.
// var sayHello = function() {
//   console.log("Hello!");
// };


// The Temporal Dead Zone (TDZ) refers to the period between the entering of a block scope
// and the point where a variable declared with let or const is initialized.
// During this time, any attempt to access the variable will result in a ReferenceError.
// This is because let and const declarations are not initialized until their definition is evaluated,
// unlike var declarations which are initialized with undefined during hoisting.
// The TDZ helps prevent accidental access to variables before they are properly initialized, promoting safer coding practices.



// ================================================================

// Q3: What are the main differences between == and ===?


//      ==(loose equality)                     |        ===(strict equality)
//  *Compares value only                       |  *Compares value and type
//  *Performs type coercion                    |  *No type coercion
//  *Different types can be equal              |  *Different types are never equal
//  *Example: 5 == '5' is true                 |  *Example: 5 === '5' is false
//  *Example: null == undefined is true        |  *Example: null === undefined is false
//  *Use when type coercion is acceptable      |  *Use for exact matches to avoid errors from unexpected type coercion


// ================================================================

// Q4. Explain how try-catch works and why it is important in async operations.

//        try-catch mechanism                                      |      Importance in async operations
//                                                                    
// *JavaScript runs try block contains code that may throw errors  | *When a promise fails, it rejects, but does not throw a synchronous error.
// *catch block executes if an error occurs in try block           | but,await turns promise rejections into thrown errors and Prevents unhandled promise rejections 
// *The error object becomes available in catch(error)             | *try-catch cleanly handles asynchronous failures
// *Prevents the app from crashing                                 | *Facilitates debugging and logging
//                                                                 | *Enhances user experience by managing errors
//                                                                 | *Enables recovery or fallback mechanisms
// *Example:                                                       | *Example:
//   try {                                                         |    async function fetchData() {
//     let x = y + 1 y is not defined lead to error                |      try {
//   } catch (error) {                                             |        let response = await fetch(url);
//     console.error("An error happened:", error.message);         |        let data = await response.json();
//   }                                                             |      } catch (error) {
//                                                                 |        console.error("Fetch error:", error);
//                                                                 |      }
//                                                                 |    }

// ================================================================    




// Q5. What’s the difference between type conversion and coercion? Provide examples of each.


//        Type conversion                                 |        Type coercion
// *Explicit conversion of a value from one               |  *Implicit conversion of a value from one 
// data type to another by programmer                     |   data type to another by JavaScript automatically 
// *Uses built-in functions or methods                    |  *Occurs during operations with different data types
// *Example: Number("123") -> 123  (string to number)     |  *Example: 5 + "10" -> "510" (5 coerced to string)
// *Example: (456).toString() -> "456"(number to string)  |  *Example: "5" * 2 -> 10 ("5" coerced to number)
// *Controlled and predictable                            |  *Can lead to unexpected results if not understood



// ================================================================


// =========================== End of File ============================

