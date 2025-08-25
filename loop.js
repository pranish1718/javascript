let name=123456789
//parseint('10') //convert string to integer
let nwNum=String(name)
console.log(typeof(nwNum));


let revname=''
for(let i=name.length-1;i>=0;i--){
    revname+=name[i]
}
console.log(revname);
if(name==revname){
    console.log('this is palindrome');
    
}else{

    console.log('ths is not a palindrome');
    
}


// let num='123456'

// let numrev=Math.floor(num%10)
// console.log(numrev);




// let num='123456'
// let numrev=''
// for()
//  Math.floor(num%10)
// console.log(numrev);


// let num='123456'
// let num1=num.toString()
// let numrev=''
// for(i=0;i<=num.length;i++){
//     numrev=num1[i]+numrev
// }

// console.log(numrev);




let str='pranish'
  let result = '';
  
  for(i=0;i<str.length;i++){
    if(i%2==0){
        result+=str[i].toUpperCase()

    }else{
        result+=str[i].toLowerCase()
    }
  }
  console.log(result);
  



// let string=  "Hello guys this is geeksforgeeks where students learn programming"
//     let st = string.split(" ")
//     let longword=''
    
// console.log(st);
// console.log(st[i].length);

// for(i=0;i<st.length;i++){



//     let stringLen=st[i].length
    
//     if(stringLen > longword.length){
//         longword=st[i]
//     }
    
// }
// console.log(longword);














//     let longest = 0;
//     let longest_word = null;
//     for (let i = 0; i < stringg.length; i++) {
//         if (longest < stringg[i].length) {
//             longest = stringg[i].length;
//             longest_word = stringg[i];
//         }
//     }
//     return longest_word;

// console.log(longest_word)

  
 
  

let num=[1,2,4,5,6,7]
let evenSum=0

num.forEach(val=>{
    if(val%2==0){
        evenSum+=val
    }
})

console.log(evenSum);
