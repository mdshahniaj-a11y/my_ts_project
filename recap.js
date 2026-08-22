"use strict";
const destination = "saint martin";
const helicopters = 99;
const countries = ["bangladesh", "nepal", "japsn", "pakistan"];
function buyBook(titel, price, discount) {
    if (discount === undefined) {
        discount = 0;
    }
    return `the book ${titel} costs ${price - discount}`;
}
const tubeLight = {
    brand: "philips",
    color: "white",
    print: 12.99,
    isAvilavle: true,
};
console.log(tubeLight.brand);
console.log(tubeLight.color);
