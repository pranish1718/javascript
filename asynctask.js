// async function task(){
// let data=await fetch('https://fakestoreapi.in/api/products')
// let hst= await data.json()
// let result=hst.products





// let takeid=result.id;
// let takeid2=result[0].id
// // console.log(result.id);
// // console.log(result[0].id);
// debugger;

// }
// task()


//createafn and fetch that band = sony 
//catg gamming


// async function brands(){
//     let music=await fetch('https://fakestoreapi.in/api/products')
//     let song=await music.json()
   
//     let musicsong=song.products
//     // console.log(musicsong);

//     // let brand1=musicsong[5].id
//     // // console.log(brand1);
// let brd=musicsong.filter(brand1=>brand1.brand=='sony')
// console.log(brd);
  


//    let cate=musicsong.filter(cate=>cate.category=='gaming')
// console.log(cate);

// debugger
// }




   
    
 

    

// brands()
   console.log('--------------------------------');


//  async function userdetail(urname) {
    

// let data = await fetch('https://jsonplaceholder.typicode.com/users')
// let movie=await data.json()


// console.log(movie);



//    for(i=0;i<movie.length;i++){
//     if(movie[i].username==urname ){
//           console.log(movie[i]);
          
// //     }
//   if(movie[i].phone==phoneno){
//         console.log(movie[i]);
        
//     }
//    }
// debugger;
//    }
//    userdetail('','1-463-123-4447')








//       let user=await fetch('https://jsonplaceholder.typicode.com/users')
//    let detail=await user.json()
//    let filt=detail.filter(name1=>name1.username=urname && name1.)
//    console.log(filt);
// Elwyn.Skiles
//    debugger;

console.log('---------------------------------------------------------');




 async function userdetail(inputt,values) {
    

let data = await fetch('https://jsonplaceholder.typicode.com/users')
let movie=await data.json()


console.log(movie);

let result=movie.filter(obj=>
    obj[inputt]==values
)


console.log(result);


//    for(i=0;i<movie.length;i++){
//     if(movie[i]==input && values){
//           console.log(movie[i]);
          
//     }
   
//    }
debugger;
   }
   userdetail('email','Shanna@melissa.tv')


//    userdetail('username','bret'

//    )
//    userdetail('email','ghhk@gmail.com')