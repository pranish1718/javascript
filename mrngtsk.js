// let a=11
// for(let i=2;i<a;i++){
//     if(a%i===0){
//         isPrime=false
//         break
//     }
//     else{
//         isPrime=true
//     }

// }
// console.log(isPrime?'true':'false');




// // let tsk=[11,18,17,15,16]
// // tsk.sort((a,b)=>a-b)
// // let slargest=tsk[tsk.length-2]
// // console.log(slargest);


// let tsk1=[11,18,15,16,17]
// let large=tsk1[0]
// let seclarget= 0
// for (let i = 1; i < tsk1.length; i++) {
   
//     if(tsk1[i] > large){
//         large=seclarget;
//         large=tsk1[i];
        
       
//     }else if(large > tsk1[i] && tsk1[i]>seclarget){
//            seclarget=tsk1[i];
//     }
    
// }
// console.log(seclarget);


// let max=Math.max(...tsk1)
// console.log(max);

// let min=Math.min(...tsk1)
// console.log(min);



// const arr = [5, 2, 10, 8, 3];

//   let largest = arr[0];
//   let secondLargest =0
// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largest) {
//       secondLargest = largest;
//       largest = arr[i];
//     } else if (arr[i] < largest && arr[i] > secondLargest) {
//       secondLargest = arr[i];
//     }
//   }





// console.log(secondLargest);

// let max1=Math.max(...arr)
// console.log(max1);

// let min1=Math.min(...arr)
// console.log(min1);


// let string='I need a peaceful life in the present life '
// let splstr=string.split(' ')


// let largest=splstr[0]
// let seclargest=''
// for(let i=1;i<splstr.length;i++){
//     currword=splstr[i]
//     if(currword.length>largest.length){
//         console.log(currword);
        
//         seclargest=largest
//         largest=currword
//     //     splstr[i]=largest
//     // largest=seclargest
//     }else if(currword.length<largest.length && currword.length>seclargest.length){
//         seclargest=currword
//         // console.log(currword);
        
//     }
   
// }

// // console.log();
// console.log(largest);

// console.log(seclargest);





// let arr='I need a peaceful life in the present life '
// let arra=arr.split(' ')


//  let largest1= arra[0];
//   let secondLargest = '';
//   for (let i = 1; i < arra.length; i++) {
//     if (arra[i].length > largest1.length) {
//       secondLargest = largest1;
//       largest1 = arra[i];
//     } else if (arra[i].length >secondLargest.length && arra[i].length < largest1.length) {
//       secondLargest = arra[i];
//     }
//   }
// console.log(secondLargest);



// let num=123457
// let reverseNum=0
// while(num>0){
//    let digit=num%10
//    reverseNum=reverseNum*10+digit
// }
// num=Math.floor(num/10)
// console.log(reverseNum)


// let arr1=[12,14,16]
// let arr2=[13,15,17]
// let mergearr=[]
// // let mergearr=arr1.concat(arr2)

// // console.log(mergearr);
// for(let i=0;i<arr2.length;i++){
//   arr1[arr1.length]=arr2[i]
// }

// arr1.sort((a,b)=>a-b)
// console.log(arr1);

// let midd1=arr1.length/2
// let midd2=(arr1.length/2) -1
// let sum=arr1[midd1]+arr1[midd2]
// console.log(sum);

// let arr1=[12,14,16]
// let arr2=[13,15]
// for(let i=0;i<arr2.length;i++){
//   arr1[arr1.length]=arr2[i]
// }

// arr1.sort((a,b)=>a-b)
// console.log(arr1);
// let mid=arr1.length
// midd1=Math.floor(mid/2)
// console.log(arr1[midd1]);


// console.log('-----------------------------------------------');

// let a=[1,3,5,7,2,4,6]


// for(i=0;i<a.length-1;i++){
//   for(j=0;j<a.length-i-1;j++){
//   if(a[j]>a[j+1]){

//          let temp=a[j]
//          a[j]=a[j+1]
//          a[j+1]=temp
//   }
// }
  
// }
//  console.log(a);

// let str='Smriti Mandhana is an cricketer and is the vice-captain of the Indian national team.'
// let occWord='Mandhana'
// let splstr=str.split(' ')
// console.log(splstr);

// for(i=0;i<splstr.length;i++){
//  if(splstr[i]==occWord){
//    let idx=str.indexOf(splstr[i])
//    console.log(idx);
//    }
//    continue; 
 
 
// }

//15/july
// function largestDiff(fndAry){
//   let larValue=0
//   let smalltValue=fndAry[0]
//   for(i=0;i<fndAry.length;i++){
//      if(fndAry[i]>larValue){
//       larValue=fndAry[i]
//      }
//      if(fndAry[i]<smalltValue){
//    smalltValue
//      }
//   }
//   // console.log(smalltValue);
//   // console.log(larValue);
//   console.log(larValue-smalltValue);
  
  
// }
// largestDiff([10,12,13,15,18])

//25/07

// function intersec(arr1,arr2){
// let newarr=[]
// for(i=0;i<arr1.length;i++){
  

//             newarr[newarr.length]=arr1[i]
//           }
//               for(j=0;j<arr2.length;j++){
//             newarr[newarr.length]=arr2[j]
        
//     }
//    const s=[...new Set(newarr)]
//    console.log(s);
   

//     }
   




// intersec([1,2,3,4,5],[2,3,4,6,7])

//26/07
// function anagram(str1,str2){
//   if(str1.length==str2.length){
//     console.log('Wait please');
// let count=0
//      for(i=0;i<str1.length;i++){
      
//       for(j=0;j<str2.length;j++){
//         if(str1[i]==str2[j]){
          
//        count++
 

     
        
     
//         }
      
//       }
//     }
    
//   }else{
//     console.log( 'to give 2 words with same length');
   
//   }
   
  
// }
// anagram('throw','worth')


//28/07
//extract #tag elements


// function extr(str){
//   let patterForExtrsct=/#[a-zA-Z0-9]+/ig
 
//   console.log(str.match(patterForExtrsct));
  
// }
// extr('gfdgf #instagram daf #qedf87')


// let sum=0
// for(i=1;i<=10;i++){
//   sum+=i
// }
// console.log(sum);

//mrngtask 19/08/25

function happy(hpynum){
   while(hpynum!=1 ){
   let sum=0
while(hpynum>0){
  let digit=hpynum%10
  sum+=digit*digit
  hpynum=Math.floor(hpynum/10)
}
  if(sum==1){
  console.log('happy number');
  break
}else if(sum>1 && sum<10){
  console.log('not');
  break
}
else{
hpynum=sum
}
}
  }
happy(178)