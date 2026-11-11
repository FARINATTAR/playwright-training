import{ParentClass} from './TestMethodParent.js'
class ChildClass extends ParentClass{

     testmethod(a,b,c){
        super.testmethod(a,b)
         console.info(a)
         console.info(b)
         this.c=c
         console.info(c)
        console.info(this.testvariable)


     }
}
 let obj = new ChildClass()
  obj.testmethod("Good Morning","Good Morning from Parent", "Hello Farin")