import { ParentClass } from './TestStaticParent.js';

class ChildClass extends ParentClass {

    static testmethod(a, b, c) {
        super.testmethod(a, b);
        console.info(a);
        console.info(b);
        this.c = c;
        console.info(c);
        console.info(this.testvariable);
    }
}

ChildClass.testmethod("Good Morning", "Good Morning from Parent", "Hello Farin");
