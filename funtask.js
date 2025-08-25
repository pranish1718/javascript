let cart=['Apple','Mango','Orange','Litchi','Grapes']

function addItem(itemName){
  
   if(cart.includes(itemName)){
    console.log('This fruit is already exists');
    
   }else{
     cart.push(itemName)
   }
}
addItem('pomegranet')
console.log(cart);


function removeItem(rmvItem){
  if(cart.includes(rmvItem)){
    let indx=cart.indexOf(rmvItem)
   let a= cart.splice(indx,1)
  }else{
    console.log('Item cannot found');
    
  }
}
removeItem('Litchi')
console.log(cart);


function viewCart(){
  for(let i=0;i<cart.length;i++){
      console.log( cart[i]);
       
  }
}
viewCart()

function sorting(){
  console.log(cart.sort());
  
}
sorting()









   
