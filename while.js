let  i=1, fact=1
while(i<=6)
{
  fact = fact*i 
  i++
}
console.log(fact)


//square of sum of even number
let sum=0
let k=1
while(k<=10){
    if(k%2==0){
        //    console.log(sum+=k**2);
        sum+=k**2
    }

   
    
    k++

}
   console.log(sum);


//fizz and buzz
let s=1
while(s<=30){
    if(s%3==0 && s%5==0){
        console.log('fizzbuzz')
    }
    else if(s%3==0){
        console.log('fizz');
       
        
    }else if(s%5==0){
        console.log('buzz');
        
    }else{
        console.log(s);
        
    }
s++
}


let str='i love cricket'

let str1=str.split('')
str1.reverse();
let str2=str1.join('')
console.log(str2);

console.log(str.toUpperCase());


let siva=[1,2,3,4,5,]
let siva1=siva.reduce((pre,curr)=>{
    return pre-curr
},100)
console.log(siva1);




let niki=1
let pr=0
while(niki<15){
    if(niki%2!=0){
     pr+=niki**3
    }
    niki++
}
console.log(pr)


