// Question 2: Method returning different data types

class Product {
    getProductInfo(type) {
        if (type === "price") {
            return 1200
        } else if (type === "name") {
            return "Headphones"
        } else if (type === "inStock") {
            return true
        } else if (type === "colors") {
            return ["Black", "White", "Blue"]
        } else if (type === "specifications") {
            return { brand: "Sony", wireless: true }
        } else {
            return null
        }
    }
}

let item = new Product()

console.log("Number:", item.getProductInfo("price"))
console.log("String:", item.getProductInfo("name"))
console.log("Boolean:", item.getProductInfo("inStock"))
console.log("Array:", item.getProductInfo("colors"))
console.log("Object:", item.getProductInfo("specifications"))
console.log("Null:", item.getProductInfo("warranty"))
