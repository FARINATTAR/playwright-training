import {GrandParentClass} from './TestMethodGrandParent.js'
export class ParentClass extends GrandParentClass{

    // constructor(a,b){
        


    // }
    testmethod(a,b){
        super.testmethod(a)
        this.b=b
        // this.testvariable = super.testvariable
        console.info(this.testvariable)
        console.info(this.b)
        
     }
}
let obj = new ParentClass()
 obj.testmethod("Good Morning from parent","Hello Bushh")