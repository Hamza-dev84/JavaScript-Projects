

let input = document.querySelector("#screen");
let btn = document.querySelectorAll(".btn");
for (const item of btn) {
    item.addEventListener("click", (e) => {
        btnText = e.target.innerText;
        if (btnText == "X") {
            btnText = "*";
        }
        else if (btnText == "÷") {
            btnText = "/";
        }

        else if(btnText == "%"){
            input.value = input.value / 100;
            return;
        }

        else if(btnText == "="){
            try {
                
                input.value = eval(input.value);
            } catch (error) {
                input.value = "Error";
            }
            return;
         }

         else if(btnText == "AC"){
            input.value = "";
            return;
         }

         else if(btnText == "C"){
            input.value = input.value.slice(0, -1);
            return;
         }

         else if(btnText == "sin"){
            input.value = Math.sin(input.value);
            return;
         }

         else if(btnText == "cos"){
            input.value = Math.cos(input.value);
            return;
         }

         else if(btnText == "tan"){
            input.value = Math.tan(input.value);
            return;
         }

         else if(btnText == "log"){
            input.value = Math.log(input.value);
            return;
         }
        input.value = input.value + btnText;
    })
    }