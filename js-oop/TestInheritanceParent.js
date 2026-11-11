import {GrandParentClass} from './TestInheritanceGrandParent.js'
export class ParentClass extends GrandParentClass{

    constructor(a, b){
        super(a)
        this.b = b
        console.info(this.testvariable)
        // console.info(this.a)
        console.info(this.b)


    }
    testmethod(){
        
     }
}
new ParentClass("Good Morning from Parent", "Test Parent message")