import{ParentClass} from './TestInheritanceParent.js'
class ChildClass extends ParentClass{

    constructor(a,b,c){
        super(a,b)
         console.info(a)
         console.info(b)
         this.c=c
         console.info(c)
        console.info(this.testvariable)


    }
     testmethod(){

     }
}
 new ChildClass("Good Morning Child","Test messafe from parent to child","Test child")