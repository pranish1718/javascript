let today=new Date()
console.log(today.toLocaleString());


const day = new Date('2004-09-20T8:45:00');
console.log(day.toDateString());



let date1=new Date('2006/02/21')
let  date2=new Date('2006/05/19')
if(date1<date2){
    console.log('date1 is earlier than date2');
    
}else{
    console.log('date2 is earlier than date1');
    
}

console.log(date1.setDate(20));
console.log(date1);

console.log(date1.toLocaleString());

date1.setDate(date1.getDate()+8)
console.log(date1);

date1.setDate(date1.getDate()-15)
console.log(date1);

let day1=new Date('2005-05-19')
let day2=new Date('2005-09-21')

let diffdy=day2.getDate()-day1.getDate()
console.log(diffdy);


// let milsec1=day1.getTime();
// console.log(milsec1);

// let milsec2=day2.getTime();
// console.log(milsec2);

// let diff=new Date(milsec2-milsec1)
// console.log(diff);














