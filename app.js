
const functions = [
    x => x + 1,
    x => x * x,
    x => 2 * x
];

// var compose = function(functions) {

//     return function(x) {
//         // If array is empty = return x
//         if (functions.length === 0) {
//             return x;
//         }

//         let result = x;

//         for (let i = functions.length - 1; i >= 0; i--) {
//             console.log(functions[i]);

//             result = functions[i](result);
//             console.log(result);

//         }

//         return result;
//     }
// };

// const composedFunction = compose(functions);



const functions2 = [
    x => 10 * x,
    x => 10 * x,
    x => 10 * x
];

// console.log(compose(functions2)(1)); 


var compose = function (functions) {
    return (x) =>              //accumelator  //code block
        functions.reduceRight((result, fn) => fn(result), x);
};                                     //currentValue     //initial value

console.log(compose(functions)(4)); 
console.log(compose(functions2)(1)); 

