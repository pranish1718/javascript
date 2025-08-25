///1
function regexpresson(char){
let patern=/[a-z]/
let patern1=/[A-Z]/
let patern2=/\d/
let patern3=/[!,@,#,$,%,^,&,*,~]/
// console.log(patern.test('s'));
if(patern.test(char)==true){
    console.log('A lowercase letter');
    
}else if(patern1.test(char)==true){
    console.log('An uppercase letter');
    
}else if(patern2.test(char)==true){
    console.log('A digit');
    
}
else{
     console.log('A special character');
        
    }
}

regexpresson('8')


//2
let cheChar=/[A-Za-z]+\d+/  //why can't use open and end patern together
console.log(cheChar.test('Asthetic123'));

//3
let linksmriti='smriti mandhana wki link is https://en.wikipedia.org/ 21/09/2006'
let link=/[a-z]+[:,//,.]+[a-z]+\.+[a-z]+\.+[a-z]{2,6}/ig
let date=/[0-9]+[/][0-9]+[/][0-9]{1,4}/ig
console.log(linksmriti.match(date));

console.log(linksmriti.match(link));

//4
function emai(mailid){
let email = /[a-z0-9_]+@[a-z]+\.[a-z]{2,6}(\.[a-z]{2,6})?/ig
console.log(email.test(mailid));

}
emai('pranish_1817@gmail.com')
console.log('________________');


//5
function dateOfre(datefortest){
    let datePatern=/\d[0-9]+[/]\d[0-9]+[/][0-9]{1,4}/
    console.log('w',datePatern.test(datefortest));
    
}
dateOfre('21/12/2005')

//6
function extensiion(fileName){
    let extePatern=/\.[a-z]{2,4}([a-z]{2,4})?/ig
    //let extract=extePatern.exec(fileName)
    // console.log(extract);
    console.log(fileName.match(extePatern));
    
    
}
extensiion("image.png.pdf")

//7
function num(number){
    let numPat=/[0-9]{7,10}/
    console.log(numPat.test(number));
    
}
num('23456786')

//8
function password(pass){
    let passPattern=/([A-Z]+[a-z]+[~,!,@,#,$,%,^,&,*]+[0-9]+)/ig
   if(pass.length<8)
   {
    console.log('must have 8 char');
    
   }
    else{
         (passPattern.test(pass));
    }
}
password('Atu$12345')
