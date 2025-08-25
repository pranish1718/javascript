let user={
    //keys:values
    name:'pranish',
    age:21,
    marks:[15,68,91],
    address:{
        pincode:64100,
        city:'coimbatore'
    },
totalMarks:function (){
    return this.marks[0]+this.marks[1]+this.marks[2]

},
findDeg:function (deg){
    return `${this.name} is pursuing ${deg}`
}
} //object

console.log(user);
console.log(user.age); //dot notation
console.log(user.marks[1]);
console.log(user.address.city);


let findable='marks'


console.log(user['age']);

console.log(user[findable]); //box notation

user.bldgrp='O+ve'
console.log(user);

user.age=15;
console.log(user);


console.log(Object.keys(user));
console.log(Object.values(user));

console.log(user.totalMarks());
console.log(user.findDeg('it'));




let stud=[]



{
    bal=100
}




