        //    let input = document.getElementById("pass");
        const pass = document.getElementById("pass");
        const email = document.getElementById("email");
        const msg = document.getElementById("msg");
        let str = document.getElementById("str");

        function updateStrength(text, color){
            str.innerHTML = text;
            str.style.color = color;
        }
        
        pass.addEventListener("input",function(){
            const passInput = pass.value;
            if(passInput.trim() === ""){
                updateStrength("");
                return;
            }else if(passInput.length >= 8 &&
             /[!@#$%^&*]/.test(passInput) &&
              /[A-Z]/.test(passInput) &&
               /[a-z]/.test(passInput) &&
              /[0-9]/.test(passInput)){
                updateStrength("Strong","Green");
            }else if(passInput.length >= 6 &&
            /[A-Z]/.test(passInput) &&
            /[a-z]/.test(passInput) &&
            /[0-9]/.test(passInput)
        ){
                updateStrength("Medium","orange");
            }else{
                updateStrength("Weak","red");
            }
        });

       function showMSG(text, color){
         msg.innerHTML = text;
         msg.style.color = color;
       }
        
       const btn = document.getElementById("btn");
       btn.addEventListener("click",function(event){
        let emailPattern = /\S+@\S+\.\S+/;
           const passInput = pass.value;
           const emailInput = email.value;
           event.preventDefault();
           
           if(emailInput.trim() === "" ){
            updateStrength("");
            showMSG("Email is Empty", "red");
        }else if(!emailPattern.test(emailInput)){
            showMSG("Enter valid Email", "red");
        }else if(passInput.trim() === ""){
            showMSG("Password is Empty","red");
        }else if(passInput.length < 6){
            showMSG("Password too short", "red");
        }else{
            
               updateStrength("","");
               showMSG("Login Successful ✅" , "green")   
           }
       });
       
       let eye = document.getElementById("eye");
       eye.addEventListener("click",function(){
            if(pass.type === "password"){
                pass.type = "text";
                eye.innerHTML = "🙈";
            }else{
                pass.type = "password";
                eye.innerHTML = "👁";
            }
       });