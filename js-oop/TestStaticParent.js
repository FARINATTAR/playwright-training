import { GrandParentClass } from './TestStaticGrandParent.js';

export class ParentClass extends GrandParentClass {

    static testmethod(a, b) {
        super.testmethod(a);
        this.b = b;
        console.info(this.testvariable);
        console.info(this.b);
    }
}

ParentClass.testmethod("Good Morning from parent", "Hello Bushh");
