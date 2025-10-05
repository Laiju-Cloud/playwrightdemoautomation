import { log } from "console"

console.log("Hello world")
 const a=7
 console.log(a)
 console.log(typeof(a))
 const flag = true
 if(!flag){
    console.log("Trueee")
 }
else {
    console.log("falsee")
}
for(let i =1;i<=10;i++){
    if(i%2==0 && i%5==0){
     console.log(i)
    }
}
let marks=[10,20,30,5,3]
let print = marks.filter(marks=>marks%2==0).map(a=>a*2).reduce((c,d)=>c+d,0);
console.log(print);
//sorting of array
let fruits =["apple","orange", "kiwi"]
console.log(fruits.sort())
console.log(fruits.reverse())
console.log(marks.sort((a,b)=>a-b))
//functions - block of co0de wrapped in a  
let sum=(c,d)=>c+d
console.log(sum(22,12))