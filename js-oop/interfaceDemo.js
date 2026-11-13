/**
 * 
 * @interface
 * 
 */


function shape(){

}


/**
 * @function
 * @name shape#getArea
 * @return {Object} 
 * 
 */

/**
 * 
 * @implements {shape}
 */


class Rectangle{
    constructor(lenght, breadth){
        this.lenght = lenght
        this.breadth = breadth
    }

    getArea(){
        return this.lenght * this.breadth
    }

}

/**
 * 
 * @implements {shape}
 */

class Circle{
    constructor(radius){
        this.radius = radius
    }

    getArea(){
        return Math.PI * this.radius * this.radius
    }

}




let rect = new Rectangle(20, 20)
console.info(rect.getArea())

let cir = new Circle(10)
console.info(cir.getArea())
