let sent='i love cricket'
let splitsent=sent.split(' ')



let longword=''

for(i=0;i<splitsent.length;i++){
    
    
if(splitsent[i].length > longword.length)//it will check the length of fst index with longword length if yes then len of index is stored in longwrd
    {
    longword=splitsent[i]
}
}
console.log(longword);





let sent1='she love i cricket'
let splitsent1=sent.split(' ')


let smallword=splitsent1[0]
// smallword.length=1

for(i=0;i<splitsent.length;i++){
    
    
if(splitsent[i].length < smallword.length)//it will check the length of fst index with longword length if yes then len of index is stored in longwrd
    {
    smallword=splitsent[i]
}
}
console.log(smallword);



let word='cricket'
let count=0
let checkchar='c'
// le

   
    

 console.log(count);