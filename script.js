//Callback function
function processUser(name,callback){
    console.log("processUser.....")
    callback(name)
}
function greet(name){
    console.log("Hello " +name)
}
//greet("Moiz");

processUser("Moiz",greet)

// Yahan kya hua?
// greet ko humne argument me diya
// processUser ne baad me usay run kiya
// Is liye greet = callback function
//  Important:
// Humne greet() nahi likha
// Sirf greet likha (reference diya)

//Anonymous Callback
function calculate(a,b,operation){
    operation(a,b)
}
calculate(5,3,function(x,y){
    console.log(x+y)
})

// Yahan:
// Function direct argument me diya
// Isay kehte hain anonymous callback

//Callbacks are often used in asynchronous operations like events, timers, or API calls
setTimeout (function(){
    console.log("Run after 2 second")
},2000)
//Yahan function 2 sec baad run ho raha hai → callback

//  callback function wo hota hai jo kisi dusre function ko argument me diya jata hai aur baad me execute hota hai.
//   Ye commonly events aur asynchronous operations me use hota hai.

//setTimeout asynchronous hota hai. Isme jo function hum pass karte hain wo delay ke baad execute hota hai, is liye wo callback function kehlata hai.

// Synchronous Callback

// Immediately run hota hai
function test(callback){
    callback()
}
test(function(){
    console.log("Call Now")
})

//Asynchronous Callback

//Delay ya event ke baad run hota hai
setTimeout(function(){
    console.log("Run Later")
},4000)