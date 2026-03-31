// console.log("hello");
// Task 1

function delayValues(ms,value){
    return new Promise((resolve)=> {
        setTimeout(() => {
            resolve(value)
        }, ms);
    })
}
delayValues(2000,"Asad Raza")
.then((result)=> {
    console.log(result);
    
})

// Task 2 

function step1(value){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log("step 1 received:",value);
            resolve(value + 1)
            
        }, 1000);
    })
}
function step2(value){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log("step 2 received:",value);
            resolve(value * 2)
            
        }, 1000);
    })
}
function step3(value){
    return new Promise((resolve)=>{
        setTimeout(() => {
            console.log("Final step:",value);
            
        }, 1000);
    })
}
step1(5).then(step2).then(step3)