export class GrandParentClass {

    static testmethod(a) {
        this.testvariable = "Hello Grandparent";
        this.a = a;
        console.info(this.a);
        console.info(this.testvariable);
    }
}

GrandParentClass.testmethod("Good Morning");
