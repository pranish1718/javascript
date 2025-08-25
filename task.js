let x='level'
let y=x.split('')
y.reverse();
let z=y.join('')
if(x==z){
    console.log('this is palindrome');
    
}else{
    console.log('ths is not a palindrome');
    
}




let a=12345654321
let b=String(a)
let c=''
for(i=b.length-1;i>=0;i--){
    c+=b[i]
}
console.log(c);




if(a==c){
    console.log('this is palindrome');
    
}else{
    console.log('ths is not a palindrome');
    
}

//  let lu='i love crickrt'
//  let clu=lu.split('')
//  let vow=['a','e','i','o','u']
//  let check=lu.includes('e','i','o',)
//  console.log(check.length);
 
//  console.log(check);
 
let num=[21,13,14,15,16,17,118]
let max=Math.max(...num)
console.log(max);



