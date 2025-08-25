function curry(amt){
    return function(gst){
        return amt+(amt*gst)
    }
}
let bis=curry(10)
let gros=curry(30)
let fur=curry(100)

console.log(bis(0.2));
console.log(gros(0.1));
console.log(fur(0.2));


function table(prani){
    let siva=1
    return function(){
        console.log(siva*prani);
         
          siva++
    }
}
let jum=table(10)
jum();
jum();
jum();
jum();



