// let paymentA= new Promise((resolve,reject)=>{

//     let response=false
//     if(response){
//         setTimeout(resolve,1000,'Payment A Success')

//     }else{
//         reject('Payment A Failed')
//     }

// })


// paymentA.then(res=>console.log(res))
// .catch(err=>console.error(err))
//settimeout(time bomb- after the given tme it will trigger the given function) , setInterval


//HANDLING WITH MORE PROMISES
let paymentA= new Promise((resolve,reject)=>{

    let response=true
    if(response){
        setTimeout(resolve,1000,'Payment A Success')

    }else{
        reject('Payment A Failed')
    }

})


let paymentb= new Promise((resolve,reject)=>{

    let response=false
    if(response){
        setTimeout(resolve,2000,'Payment b Success')

    }else{
        reject('Payment B Failed')
    }

})



// Promise.all([paymentA,paymentb])
// .then(res=>console.log(res))
// .catch(err=>console.error(err)
// )

Promise.allSettled([paymentA,paymentb])
.then(res=>console.log(res))
.catch(err=>console.error(err)
)

// Promise.race([paymentA,paymentb])
// .then(res=>console.log(res))
// .catch(err=>console.error(err)
// )