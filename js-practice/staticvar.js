class TestStatic{
    static a = 10;

    constructor(){
        // let static a1 = 10 Compiler issue
    }

    static method1(){
        // let static z1 = 10; Compiler issue
        console.info(this.a);
    }
}

TestStatic.method1();