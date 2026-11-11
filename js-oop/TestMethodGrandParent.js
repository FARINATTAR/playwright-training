export class GrandParentClass{

    
    testmethod(a){
        
        this.testvariable ="Hello Grandparent"
        this.a=a
         console.info(this.a)
        console.info(this.testvariable)
       
        
     }
    }

 let obj = new GrandParentClass()
 obj.testmethod("Good Morning")