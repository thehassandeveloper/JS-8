let bulbImg = document.getElementById("bulbImg");
let btnOn = document.getElementById("btnOn");
let btnOff = document.getElementById("btnOff");

btnOn.addEventListener("click", function(){
    bulbImg.src = "https://www.w3schools.com/js/pic_bulbon.gif";
    btnOn.style.background = "green";
    btnOff.style.background = "dodgerblue";
});

btnOff.addEventListener("click", function(){
    bulbImg.src = "https://www.w3schools.com/js/pic_bulboff.gif";
    btnOn.style.background = "dodgerblue";
    btnOff.style.background = "red";
});
let screen = document.getElementById("calcScreen");
let btnContainer = document.getElementById("buttons");

let numbers = ["7","8","9","+",
               "4","5","6","-",
               "1","2","3","*",
               "C","0","=","/"];

let valueA = "";
let valueB = "";
let mathOp = "";

numbers.forEach(function(btnValue){

    let btn = document.createElement("button");
    btn.innerText = btnValue;

    if(["+","-","*","/","="].includes(btnValue)){
        btn.classList.add("operator");
    }
    if(btnValue === "C"){
        btn.classList.add("clear");
    }

    btn.addEventListener("click", function(){
        handleCalc(btnValue);
    });

    btnContainer.appendChild(btn);
});


function handleCalc(v){

    if(!isNaN(v)){  
        screen.innerText += v;
    }

    else if(["+","-","*","/"].includes(v)){
        if(valueA === ""){
            valueA = screen.innerText;
            mathOp = v;
            screen.innerText = "";
        }
        else if(screen.innerText !== ""){
            valueB = screen.innerText;
            let result = solve(valueA, mathOp, valueB);
            screen.innerText = result;
            valueA = result;
            mathOp = v;
            screen.innerText = "";
        }
    }

    else if(v === "C"){
        valueA = valueB = mathOp = "";
        screen.innerText = "";
    }

    else if(v === "="){
        if(mathOp !== ""){
            valueB = screen.innerText;
            screen.innerText = solve(valueA, mathOp, valueB);
            valueA = valueB = mathOp = "";
        }
    }
}
function solve(a, op, b){
    a = Number(a);
    b = Number(b);

    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return b === 0 ? "Error" : a / b;
}
let pwdField = document.getElementById("pwd");
let eyeIcon = document.getElementById("eyeIcon");

eyeIcon.addEventListener("click", function(){
    if(pwdField.type === "password"){
        pwdField.type = "text";
        eyeIcon.className = "fa-solid fa-eye";
    } else {
        pwdField.type = "password";
        eyeIcon.className = "fa-solid fa-eye-slash";
    }
});