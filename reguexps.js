// regexp: 
// ^ - start of the pattern
// $ - end of the pattern
// [] - range
// + - 1 or more char
// *- 0 or more char
// {n} - exact count
//{n,m} - count b/w n to m
// {n,} - atleast n count
// \w - alphanumeric
// \W - non word char 
// \d - digits only
// \D -non digits
// \s - space only
// \S - non space
// . - any single char
// ? - 0 or 1 (optional)
// | - this or that

// flags : i => case insensitive,g => gobal search

// let pattern =/^[a-zA-Z]*[0-9]{5,}$/
let pattern = /\w+(kind|love)/i
let str = "h67hrlove"


console.log(pattern.test(str));

// 

let email = /[a-z0-9_]+@(?<domain>[a-z]+)\.[a-z]{2,6}(\.[a-z]{2,6})?/ig

console.log(email.test("sample123@gmial.com"));


// extraction

let sentence = "jhjdf ksdjf ksdjfhs ksdjfs example@gmail.com.in dkfj kjdf kjdfdk jknkd kjdfd mailme@ymail.com"

let res = email.exec(sentence)

console.log(res);


let res1 = sentence.match(email)
console.log(res1);

// split,replace

console.log('-----------------------------------------------------');

let setpattern=/^[a-zA-z]+[~,!,@,#,\$,%,\^,&].[0-9]+@[a-z]+\.[a-z]{2,6}$/
let chkpat='pranish$1817@gmail.com'
console.log(setpattern.test(chkpat));
