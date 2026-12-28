// Question 1
const sumAndDifference = (arr) => {
    let sum = arr[0] + arr[1];
    let difference = arr[0] - arr[1];
    return {
        sum: sum,
        Difference: difference
    }
}
console.log(sumAndDifference([5, 3])); // Output: Sum: 8, Difference: 2
console.log(sumAndDifference([10, 7])); // Output: Sum: 17, Difference: 3

// Question 2
const extractFirstAndLast = (arr) => {
    let firstChar = arr[0];
    let lastChar = arr.length - 1;
    return {
        FirstChar: firstChar,
        LastChar: lastChar
    }
}
console.log(extractFirstAndLast("hello")); // Output: First character: h, Last character: o
console.log(extractFirstAndLast("world")); // Output: First character: w, Last character: d

// Question 3
const calculateRectangleArea = (arr) => {
    let area = arr.length * arr.width
    return area;
}
console.log(calculateRectangleArea({ length: 5, width: 3 })); // Output: The area of the rectangle is: 15
console.log(calculateRectangleArea({ length: 8, width: 4 })); // Output: The area of the rectangle is: 32

// Question 4
const getFirstTwoColors = (color) => {
    const [ first, second ] = color
    return `The first two colors are: ${first} and ${second}`;
}
console.log(getFirstTwoColors(["red", "blue", "green", "yellow"])); // Output: The first two colors are: red and blue
console.log(getFirstTwoColors(["orange", "purple", "pink"])); // Output: The first two colors are: orange and purple

// Question 5
const extractNestedInfo = (obj) => {
    const {data: {name, age, country}} = obj
    return `${name} is ${age} years old and lives in ${country}`
}

console.log(extractNestedInfo({ data: { name: "John", age: 35, country: "USA" } }));
// Output: John is 35 years old and lives in USA.
console.log(extractNestedInfo({ data: { name: "Emma", age: 28, country: "Canada" } }));
// Output: Emma is 28 years old and lives in Canada.

// Question 6
const productAndDifference = (arr) => {
    let product = arr[0] * arr[1];
    let sub = product - arr[2];
    return `Product and Difference: ${sub}`;
}
console.log(productAndDifference([5, 3, 5, 6])); // Output: Product and Difference: 10
console.log(productAndDifference([10, 7, 35, 30])); // Output: Product and Difference: 35

// Question 7
const extractData = (obj) => {
    const {product: {itemName , description, manufacturingCountry}} = obj
    return `Item name: ${itemName}, Description: ${description}, Manufacturing Country: ${manufacturingCountry}`
}
console.log(extractData({ id: 1, product: { itemName: "Pencil", description: "Extra Dark Pencil", manufacturingCountry: "USA" } }));
// Output: Item name: Pencil, Description: Extra Dark Pencil, Manufacturing Country: USA
console.log(extractData({ id: 2, product: { itemName: "Sharpener", description: "Faber Castell Premium", manufacturingCountry: "Germany" } }));
// Output: Item name: Sharpener, Description: Faber Castell Premium, Manufacturing Country: Germany