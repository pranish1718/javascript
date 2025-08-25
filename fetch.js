// let data = fetch('https://jsonplaceholder.typicode.com/users')
// console.log(data);



// let data = fetch('https://jsonplaceholder.typicode.com/users')
// .then(res=>console.log(res.json())
// )


let data = fetch('https://jsonplaceholder.typicode.com/users')
.then(res=>res.json())
.then(respp=>console.log(respp))
.catch(err=>console.error(err.message)
)


let data1=fetch('https://jsonplaceholder.typicode.com/todos')

.then(res1=>res1.json())
.then(respp1=>console.log(respp1))



let paymentb= new Promise((resolve,reject)=>{

    let response=true
    if(response){
        setTimeout(resolve,1000,'JananiDharaniRoshiniPrani')
      
    }else{
        reject('Payment B Failed')
    }

})
paymentb.then(res=>console.log(res))



let data2=fetch('https://jsonplaceholder.typicode.com/albums')

.then(re2=>re2.json())
.then(respp2=>console.log(respp2))



