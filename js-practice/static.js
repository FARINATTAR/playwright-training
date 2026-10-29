class Demo{
    static{
        console.log("Block 3")
    }

    static{
        console.log("Block 4")
    }

    static{
        console.log("Block 1")
    }

    static{
        console.log("Block 2")
    }

    method1(){
        console.log("My test method")
    }
}

let obj1 = new Demo()
obj1.method1()