export class GrandParentClass{

    constructor(a){
        this.testvariable ="Hello Grandparent"
        this.a = a
        console.info(this.a)
        console.info(this.testvariable)

    }
    testmethod(){
        
     }
}
 new GrandParentClass("Good Morning from GrandParent")