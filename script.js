let pass = document.querySelector("#password")
let btn = document.querySelector("button")
let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowercase = "abcdefghijklmnopqrstuvwxyz"
let number = "12345679890"
let symbol = "<>@!#$%^&*()+=_-?"
let length = 12
let random = uppercase + lowercase + number + symbol
btn.addEventListener("click",function(){
    let password =""
    password += uppercase[Math.floor(Math.random()*uppercase.length)]
    password += lowercase[Math.floor(Math.random()*lowercase.length)]
    password += number[Math.floor(Math.random()*number.length)]
    password += symbol[Math.floor(Math.random()*symbol.length)]
    while(length>password.length)
    {
        password += random[Math.floor(Math.random()*random.length)]
    }
    pass.value = password
    
    
})
