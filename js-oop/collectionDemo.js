// // // let myFruitSet = new Set(['Apple', 'Mango', 'Orange', 'Peach', 'Cherry'])
// // // myFruitSet.add('Pineapple')
// // // myFruitSet.delete('apple')
// // // console.info(myFruitSet.has("Mango"))
// // // console.info(myFruitSet.entries())
// // // console.info(myFruitSet)

// var mymap = new Map()

// mymap.set("Farin", 98)
// mymap.set("Bushra", 92)
// mymap.set("Bushra", 95)
// mymap.set("Zoya", 70)

// console.info("Before:", mymap)

// mymap.forEach((value, key) => {
//     if (value === 95) {
//         mymap.delete(key)
//     }
// })

// console.info("After deleting 70:", mymap)



// let myfruitset = new Set(['Apple', 'Banana', 'Mango', 'Kiwi', 'WaterMelon', 'Pineapple', 'Papaya']);

// myfruitset.add('Grapes');
// myfruitset.delete('Apple');
// // myfruitset.add('Apple');

// console.info(myfruitset);
// console.info(myfruitset.has('Kiwi'));
// console.info(myfruitset.entries());




// var mymap = new Map();

// mymap.set('Name1', 'Farin');
// mymap.set('Name2', 'Bushra');
// mymap.set('Name3', 'Sejal');
// mymap.set('Empid1', '101');
// mymap.set('Empid2', '102');
// mymap.set('Name4', 'Bushra')


// console.info(mymap.values());

// mymap.forEach((value, key) => {
//   console.info(key + ': ' + value);
// });


// const values = Array.from(mymap.values());

// for (let i = 0; i < values.length; i++) {
//   mymap.delete(values[i]);
// }
// console.info(mymap.entries());

var myMap = new Map();

myMap.set("name", "freeCodeCamp");
myMap.set(2, "blog");
myMap.set("name2", "freeCodeCamptest");
myMap.set(3, "blogtest");


var values = myMap.values();
for (const value of values) {
    if(value == "freeCodeCamptest"){
        keyforthevalue = [...myMap].find(([key, val]) => val == value)[0];
        myMap.delete(keyforthevalue);

    }
    console.info(myMap.entries());
}