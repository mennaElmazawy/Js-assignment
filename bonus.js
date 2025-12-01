// Write a function createCounter. It should accept an initial integer init. It should return an object with three functions.

// The three functions are:

// increment() increases the current value by 1 and then returns it.
// decrement() reduces the current value by 1 and then returns it.
// reset() sets the current value to init and then returns it.


// function createCounter(init) {
//     let currentValue = init;
//     return {
//         increment () {
//             currentValue += 1;
//             console.log(currentValue);
//             return currentValue;
//         }
//         ,
//         decrement () {
//             currentValue -= 1;
//             console.log(currentValue);
//             return currentValue;
//         }
//         ,
//         reset () {
//             currentValue = init;
//             console.log(currentValue);
//             return currentValue;
//         }
//     };
// }

// Example usage:

// Example 1:
// const counter = createCounter(5);
// counter.increment(); // 6
// counter.reset(); // 5
// counter.decrement(); // 4


// Example 2:
// const counter = createCounter(0);
// counter.increment(); // 1
// counter.increment(); // 2
// counter.decrement(); // 1
// counter.reset(); // 0
// counter.reset(); // 0
 