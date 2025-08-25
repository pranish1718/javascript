const students = [
  { name: "Akash", marks: 87 },
  { name: "Meena", marks: 92 },
  { name: "Rahul", marks: 76 },
  { name: "Priya", marks: 95 },
  { name: "Vikram", marks: 63 },
  { name: "Sneha", marks: 89 },
  { name: "Karan", marks: 54 },
  { name: "Divya", marks: 99 },
  { name: "Sanjay", marks: 81 },
  { name: "Anita", marks: 70 }
];
console.log('#first question');

let filtmark=students.filter((obj)=>
obj.marks>90)
console.log(filtmark);

let uppercase=students.map(student=>(student.name.toUpperCase()))
console.log(uppercase);

let sortMark=[...students].sort((a,b)=>b.marks-a.marks)
console.log(sortMark);

let total=students.reduce((sum,student)=>sum+student.marks,0)
let avg=total/students.length
console.log(avg);


console.log('#second question');


const emailList = [
  "john.doe@gmail.com",
  "JANE.SMITH@yahoo.com",
  "  alice@outlook.com ",
  "bob_the_builder@protonmail.com",
  "charlie123GMAIL.COM",
  "emma.watson@gmail.com",
  "test.user@YAHOO.COM ",
  "mike@icloudcom",
  " nina99@zoho.com",
  "user@example.com "
];


const trimemail = emailList.map(email => email.trim().toLowerCase());

console.log(trimemail);
let setpattern=/^[a-zA-z0-9~_!#&\.]+@[a-z]+\.[a-z]{2,6}$/i
let matchPat=emailList.filter(mail => setpattern.test(mail.trim()))
console.log(matchPat);
console.log(matchPat.length);





//console.log(`Valid email count: ${validCount}`);


console.log('third question');
const dateList = [
  "2025-07-25",
  "2024-12-10",
  "2025-01-01",
  "2023-05-14",
  "2026-08-09",
  "2022-11-30",
  "2025-04-18",
  "2024-09-21",
  "2025-12-25",
  "2023-01-10",
  "2026-03-17",
  "2024-02-29",
  "2025-10-05",
  "2023-07-01",
  "2025-06-15",
  "2024-04-01",
  "2025-11-11",
  "2022-12-31",
  "2024-06-30",
  "2025-09-09"
];
let dateObj=new Date()
console.log(dateList.toLocaleString());




var today = new Date();
var dd = today.getDate();

var mm = today.getMonth()+1; 
var yyyy = today.getFullYear();
if(dd<10) 
{
    dd='0'+dd;
} 

if(mm<10) 
{
    mm='0'+mm;
} 
// today = yyyy+'/'+mm+'/'+dd;
// console.log(today);

dateObj = dateList.map(i => new Date(i))
console.log(dateObj);

let future=dateList.filter(date=> new Date(date)>today)
console.log(future);
let asce=dateList.sort((a,b)=>a-b) 
console.log(asce);


// const day = new Date();



// const formattedFutureDates = dateList
//   .map(dateStr => new Date(dateStr))   
//   console.log(formattedFutureDates);
  

  
         
    
    
