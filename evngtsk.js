//1 GST


console.log('-----------------');




//6 SI
let p=15; n=25; r=20;

 let Simpleinterst=p*n*r/100;
 console.log(Simpleinterst);

 //7 total surface area


 let r1=3
 let h=5
 let tsf=2*3.14*r1*(r1+h)
 console.log(tsf);

 //

 let mark=80;
if(mark>60 && mark<=70){
    console.log('D Grade');
    
}else if(mark>70 && mark<=80){
 console.log('C grade');
}
else if(mark>80 && mark<=90){
     console.log('B grade');
}
else if(mark>90 && mark<100){
     console.log('A grade');
}else{
    console.log('Invalid Mark');
}
 //leap year
 for(let year=2000;year<=2050;year++){
    if((year%4===0 && year%100!==0 )||(year%400===0)){
        console.log(year);
        
    } 
 }


 //temp
 let c=30
 let f=(9/5)*c+32
 console.log(f);

 //disc
 let amount=50000
 let discount=50000-((5/100)*50000)
 console.log(discount);

 //electricity bil


let unit=250
let unit1=unit*3;
let unit2=(100*3)+((unit-100)*5)
let unit3=(100*3)+(100*5)+((unit-200)*7)
let unit4=(100*3)+(100*5)+((unit-200)*7+((unit-300)*10))
if(unit>0 && unit<=100){
    console.log(unit1);
    
}else if(unit>100 && unit<=200){
    console.log(unit2);
    
}else if(unit>200){
    console.log(unit3);
    
}
else if(unit>300){
    console.log(unit4);
    
}
else{
    console.log('cost not calculated');
    
}
//
let units=320
let units1=units*3;
let units2=(100*3)+((units-100)*5)
let units3=(100*3)+(100*5)+((units-200)*7)
let units4=(100*3)+(100*5)+(100*7)+((units-300)*10)
if(units>0 && units<=100){
    console.log(units1);
    
}else if(units>100 && units<=200){
    console.log(units2);
    
}else if(units>200){
    console.log(units3);
    
}
else if(units>300){
    console.log(units4);
    
}
else{
    console.log('cost not calculated');
    
}
//
 function fibanocci(numTerms){
    let a=0 
    let b=1
    let nextTerm=0
    for(i=0;i<numTerms;i++){
       
    console.log(a);
let nxt=a+b
a=b
b=nxt
    
}
 }
fibanocci(6)
console.log('---------------');

let amt=4000
let totalAmt=amt*3
let gstrate=0
if(amt>1000&& amt<7000){
    gstrate=12
}
let getamt=(totalAmt*gstrate)/100
let totalBill=totalAmt+getamt
console.log(totalBill);
