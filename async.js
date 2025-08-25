// let data=fetch('https://jsonplaceholder.typicode.com/users')
// .then (res=>res.json())
// .then(res=>console.log(res))



async function getdata(){
    let data=await fetch('https://jsonplaceholder.typicode.com/users')
    let result=await data.json()
    console.log(result);


    //     let data1=await fetch('https://fakestoreapi.in/api/products')
    // let result1=await data1.json()
    // console.log(result1.products);
    
    

}

getdata()