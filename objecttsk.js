// let admin={
//     name:'pranish',
//     age:20,
//     bldgrp:'o+ve',
//     number:9344040005,
//     add:{
//         city:'mulanur',
//         pincode:638106,
//     }
// }

// let student1={
//     name:'siva',
//     age:18,
//     bldgrp:'o+ve',
//     number:9344040388,
//     marks:[60,70,80,80,60],
//     add:{
//         city:'sanarpalayam',
//         pincode:638106,
//     }
// }
// let student2={
//     name:'dharani',
//     age:21,
//     bldgrp:'B+ve',
//     number:986543212,
//       marks:[60,70,80,80,90],
//     add:{
//         city:'natham',
//         pincode:634100,
//     }
  
// }
// let student3={
//     name:'niki',
//     age:22,
//     bldgrp:'A+ve',
//     number:7806950851,
//     marks:[60,70,80,96,80],
//     add:{
//         city:'thiruneelakandapuram',
//         pincode:638106,
//     }
// }
// let student4={
//     name:'nandy',
//     age:19,
//     bldgrp:'B-ve',
//     number:5090404439,
//     marks:[60,70,80,80,87],
//     add:{
//         city:'coimbatore',
//         pincode:638106,
//     }
// }
// let student5={
//     name:'janani',
//     age:25,
//     bldgrp:'O+ve',
//     number:9344040905,
//     marks:[60,70,80,90,95],
//     add:{
//         city:'sivaganga',
//         pincode:644532,
//     }
// }

// let stdary=[]
// stdary.push(admin,student1,student2,student3,student4,student5)
// console.log(stdary);


// //json - LIGHT WEIGHT ABLE TO TRANSFER DATA FROM CLIENT TO SERER SERVER TO CLIENT

// let jsonedOBj= JSON.stringify(student1)
// console.log(jsonedOBj);

// let newobj=JSON.parse(jsonedOBj)
// console.log(newobj);



let customerName={
     name:'pranish',
    age:20,
    number:9344040005,
    AccountNo:1468120000326,
    branch:'mulanur',
    IFSCcode:'CNRB1468',
    Balance:100,
    deposit:function (dep){
       
            return this.Balance+dep

    },
withdrw:function(amount){
   let balenquiry= this.Balance-amount
    if(amount>this.Balance){
        console.log('Insufficient Balance');
        
    }
    else{
        console.log('withdraw function is processing');
       
        console.log(`Balance amount of ${this.AccountNo} is ${balenquiry}`)   
    }
      
}

}

console.log(customerName.deposit(900));
console.log(customerName.withdrw(50));

let jsonobject=JSON.stringify(customerName)
console.log(jsonobject);

let jsonobj=JSON.parse(jsonobject)
console.log(jsonobj);


