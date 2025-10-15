const form = document.querySelector("form")
const name = document.getElementById("name")
const email = document.getElementById("email")
const password = document.getElementById("password")
const passwordConfirm = document.getElementById("password_comfirm")
const submit = document.getElementById("submit")
const error_Name = document.getElementById("name_error")
const email_error = document.getElementById("email_error")
const password_error = document.getElementById("password_error")
const passwordConfirm_error = document.getElementById("password_comfirm_error")

form.addEventListener("submit", (e)=>{
    let result = checkup()
    if (result == false){
        e.preventDefault()
    }else{
        form.reset()
    }
    
})


function checkup(){
    let state = []
    if (name.value.length < 5){
        name.className="myEntryError"
        error_Name.innerText = "Your name should more than 5 charcters!"
        state.push(false)
    }else{
        name.className="myEntryPass"
        error_Name.innerText = ""
        state.push(true)
    }

    if (!email.value.includes("@") || !email.value.includes(".com")){
        email.className="myEntryError"
        email_error.innerText = "Your Email should have this format (myname + @gmail + .com)"
        state.push(false)
    }else{
        email.className="myEntryPass"
        email_error.innerText = ""
        state.push(true)
    }

    if (password.value.length < 8){
        password.className="myEntryError"
        password_error.innerText = "Password should be more than 8 char!"
        state.push(false)
    }else{
        password.className="myEntryPass"
        password_error.innerText = ""
        state.push(true)
    }



    if (passwordConfirm.value.length == 0){
        passwordConfirm.className="myEntryError"
        password_comfirm_error.innerText = "Confrim password is empty!"
        state.push(false)
    }else{
        if (password.value != passwordConfirm.value){
        passwordConfirm.className="myEntryError"
        password_comfirm_error.innerText = "Passwords does not match!"
        state.push(false)
        }else{
            
            
            passwordConfirm.className="myEntryPass"
            password_comfirm_error.innerText = ""
            state.push(true)
        }
    }


    
    
    if (state.includes(false)){
        return false
    }else{
        return true
    }
    
}










