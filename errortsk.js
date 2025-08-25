function error(username,age){
    try{
        if(age<1 || age>100){
            throw new Error('Age is not a valid one')
        }
        console.log(`${username} is ${age} old` );
        
        
        
    }
    
catch(err){
    console.error(err);
    
}
}
error('pranish',10)



function checkNameLen(username,pass){
    try{
        
        
        if(username.length<6  ){
            throw new Error(' is too short')
        }else if(username.length>10){
            throw new Error('name is too long')
        }
        else if(pass='prani@1921')
               console.log('Sucessfully submited');
               
    }
catch(check){
    console.error(check);
    
}
}


checkNameLen('pranish','prani@1921')

function div(a,b){
    try{
        if(b==0){
            throw new Error('Any number cannot be Divisible by zero')
        }
        let division=a/b
        console.log(division);
        
    }
    catch(divisor){
        console.error(divisor)
    }
}
div(10,0)