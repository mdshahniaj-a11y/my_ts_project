const destination: string = "saint martin";
const helicopters: number = 99;
const countries: string[] = ["bangladesh", "nepal", "japsn", "pakistan"];
function buyBook(titel: string, price: number, discount?: number): string {
    if (discount === undefined) {
        discount = 0;
    }
    return `the book ${titel} costs ${price - discount}`;
}
const tubeLight: {
    brand: string,
    color: string,
    print: number,
    isAvilavle: boolean,
} = {
    brand: "philips",
    color: "white",
    print: 12.99,
    isAvilavle: true,
}
console.log(tubeLight.brand);