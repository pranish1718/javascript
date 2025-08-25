//1

function oddorEven(a){
    if(a%2==0){
        console.log('The given number is even');
        
    }else{
        console.log('The given number is odd ');
        
    }
}
oddorEven(15)


//2question
function reverseNum(num){
let revnum=''
let strnum=String(num)
for(let i=strnum.length-1;i>=0;i--){
    revnum+=strnum[i]
}
console.log(Number(revnum) );

}


reverseNum(14683)


//3
function asciii(inpt){
    let asciiword;
    for(let i=0;i<inpt.length;i++){
        asciiword=inpt.charCodeAt(i)
    }
    console.log(asciiword);
    

}
asciii('sivanikiprani')


//4
function countWord(str){
    let splstr=str.split(' ')
    console.log(splstr.length);

    
}
countWord('heloo sir')
//5done
//6
function revstring(stumber){
    let revstring=''
    for(let i=stumber.length-1;i>=0;i--){
    revstring+=stumber[i]
 
    
}
  console.log(revstring);
}
revstring('helo geeks for geeks')

//7
function area(radi){
    let pi=3.14
    let areaOfC=pi*(radi**2)
    console.log(areaOfC);
    
}
area(5)

//8
function square(sqrNum){
    let sqrvalue=sqrNum.map(arvl=>arvl**2)
    console.log(sqrvalue);
    
}
square([1,5,10,15,20])
//9
function palindrome(word){
    let revpali=''
    for(i=word.length-1;i>=0;i--){
        revpali+=word[i]
    }
  
   
    if(word==revpali){
        console.log('this is palindrome');
        
    }else{
        console.log('this is not palindrome');
    }

}
palindrome('praniavis')

//10
function prani(numberForFact){
    let fact=1
    let i=1
    while(i<=numberForFact){
        fact=fact*i
        i++
    }

    console.log(fact);
    
}
prani(3)
console.log('---------------');

//11
function fibanocci(numTerms){
    let a=0 
    let b=1
    for(i=0;i<numTerms;i++){
       
    console.log(a);
let nxt=a+b
a=b
b=nxt
    
}}
fibanocci(6)

//12
//13
function prime(primeNumber){

for(let i=2;i<primeNumber;i++){
    if(primeNumber%i===0){
        isPrime=false
        break
    }
    else{
        isPrime=true
    }

}
console.log(isPrime?'true':'false');

}
prime(18)
//14
function sum(numerForSum){
    let strnum=String(numerForSum)
    let strnum1=strnum.split('')
    
    // console.log(strnum1);
    // let sum=0
    // for(i=0;i<strnum.length;i++){
    //    sum+=strnum[i]
       
    // }
    // console.log(sum);
    
  let redNum=strnum1.reduce((prev,curr)=>
    prev+parseInt(curr)
  ,0)
   console.log(redNum);
   
}
sum(123456)

//15
// Function to check if the number is perfect
function isPerfect(n) {
    let divisor = 0;
    for (let i = 1; i < n; i++) {
        if (n % i === 0) {
            divisor += i;
        }
    }
    return divisor === n;
}


console.log(isPerfect(46) ? "true" : "false");

//16
console.log('-----------------------');

function fiba(nb,findval){
let arr1=[]
    arr1[0]=0
 arr1[1]=1
for(i=2;i<nb;i++){
  arr1[i]=arr1[i-1]+arr1[i-2]
   
}
console.log(arr1[findval]);



}
fiba(8,6)