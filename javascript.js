let num1 = null;
let num2 = null;
let operator = null;
let operatorActive = false;
let numbersOnScreen = false;
let equalFlag = false;

const screen = document.querySelector(".screen")
const ac = document.querySelector(".ac")
ac.addEventListener("click", () => registerButton(ac))
const del = document.querySelector(".del")
del.addEventListener("click", () => registerButton(del))
const mod = document.querySelector(".mod")
mod.addEventListener("click", () => registerButton(mod))
const divide = document.querySelector(".divide")
divide.addEventListener("click", () => registerButton(divide))
const seven = document.querySelector(".seven")
seven.addEventListener("click", () => registerButton(seven))
const eight = document.querySelector(".eight")
eight.addEventListener("click", () => registerButton(eight))
const nine = document.querySelector(".nine")
nine.addEventListener("click", () => registerButton(nine))
const add = document.querySelector(".add")
add.addEventListener("click", () => registerButton(add))
const four = document.querySelector(".four")
four.addEventListener("click", () => registerButton(four))
const five = document.querySelector(".five")
five.addEventListener("click", () => registerButton(five))
const six = document.querySelector(".six")
six.addEventListener("click", () => registerButton(six))
const subtract = document.querySelector(".subtract")
subtract.addEventListener("click", () => registerButton(subtract))
const one = document.querySelector(".one")
one.addEventListener("click", () => registerButton(one))
const two = document.querySelector(".two")
two.addEventListener("click", () => registerButton(two))
const three = document.querySelector(".three")
three.addEventListener("click", () => registerButton(three))
const multiply = document.querySelector(".multiply")
multiply.addEventListener("click", () => registerButton(multiply))
const zero = document.querySelector(".zero")
zero.addEventListener("click", () => registerButton(zero))
const decimal = document.querySelector(".decimal")
decimal.addEventListener("click", () => registerButton(decimal))
const equals = document.querySelector(".equals")
equals.addEventListener("click", () => registerButton(equals))
const historySection = document.querySelector(".calcDisplay")

function addHistory(num1, operator, num2, result) {
    let calculation = `${num1} ${operator} ${num2} = ${result}`;
    let calcDiv = document.createElement("div");
    calcDiv.textContent = calculation;
    historySection.prepend(calcDiv);
    if (historySection.childElementCount > 16){
        historySection.removeChild(historySection.lastElementChild);
    }
}
function clearScreen(){
    screen.textContent = "0";
    num1 = null;
    num2 = null;
    operator = null;
    numbersOnScreen = false;
}

function deleteChar(){
    screen.textContent = screen.textContent.slice(0, -1);
    if (screen.textContent === ""){
        screen.textContent = "0";
        numbersOnScreen = false;
        num1 = null;
        num2 = null;
        operator = null;
        numbersOnScreen = false;
    }
}

function displayNum(button){
    screen.textContent += button.textContent;
}

function registerButton(button){

    let buttonIsOperator = false;
    let buttonIsOther = false;

    if ((screen.textContent === "ERROR") && (button != ac)){
        return;
    }

    if ((screen.textContent.includes(".")) && (button === decimal) && (equalFlag === false)){
        return;
    }

    if ((screen.textContent === "0") && (button === decimal)){
        screen.textContent += button.textContent;
        return;
    }

    if (button === add || 
                       button === subtract || 
                       button === multiply ||
                       button === divide ||
                       button === mod){
                        buttonIsOperator = true;
                       }
    if (button === equals || button === ac || button === del){
        buttonIsOther = true;
    }
    if (!buttonIsOperator && !buttonIsOther){
                        if (operatorActive){
                            screen.textContent = "";
                            operatorActive = false;
                        }
                        if ((screen.textContent === "0") || (equalFlag === true)){
                            if (button === decimal){
                                screen.textContent = "0";
                            }
                            else {
                                screen.textContent = "";
                            }
                        }
                        if (screen.textContent.length < 14){
                            displayNum(button);
                            equalFlag = false;
                        } 
                        else {
                            return;
                        }
                        numbersOnScreen = true;
                       }
    else if (!operator && buttonIsOperator && (button != subtract) && !numbersOnScreen){
                        num1 = screen.textContent
                        operator = button.textContent;
                        operatorActive = true;
                       }
    else if (!operator && buttonIsOperator && numbersOnScreen){
                        num1 = screen.textContent
                        operator = button.textContent;
                        operatorActive = true;
                       }
    else if (operator && (button === equals) && numbersOnScreen && !operatorActive){
                            num2 = screen.textContent;
                            operate(num1, operator, num2);
                            num1 = null;
                            num2 = null;
                            operator = null;
                       }
    else if (operator && buttonIsOperator && numbersOnScreen && !operatorActive){
                        num2 = screen.textContent;
                        let temp = operate(num1, operator, num2);
                        if (temp === "ERROR"){
                            return;
                        }
                        num1 = temp;
                        num2 = null;
                        operator = button.textContent;
                        operatorActive = true;
                        }
    else if (operator && buttonIsOperator && numbersOnScreen && operatorActive){
                        operator = button.textContent;
                        }
     else if (buttonIsOperator && !numbersOnScreen && (button === subtract)){
        screen.textContent = "-";
    }
    else if (button === del){
        deleteChar();
    }
    else if (button === ac){
        clearScreen();
    }
}


function addFunction(num1, num2){
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);
    return (num1 + num2);
}

function substractFunction(num1, num2){
    return (num1 - num2);
}

function multiplyFunction(num1, num2) {
    return(num1 * num2);
}

function divideFunction(num1, num2) {
    return (num1 / num2);
}

function modFunction(num1, num2) {
    return (num1 % num2);
}

function operate(num1, operator, num2) {
    
    let result = null;

    if ((num2 == 0) && (operator === "/")){
         num1 = null;
         num2 = null;
         operator = null;
         return;
     }

    switch (operator){
        case "+":
            result = addFunction(num1,num2);
            break;
        case "-":
            result = substractFunction(num1,num2);
            break;
        case "x":
            result = multiplyFunction(num1,num2);
            break;
        case "÷":
            result = divideFunction(num1,num2);
            break;
        case "%":
            result = modFunction(num1,num2);
            break;
    }
    clearScreen();
    result = Number(result.toFixed(11));
    result = String(result);

    if (result.length > 14){
        result = "ERROR";
        num1 = null;
        num2 = null;
        operator = null;
    }
    else {
        result = Number(result);
        addHistory(num1, operator, num2, result);
    }
    if (result === 0){
        numbersOnScreen = false;
    }
    else {
        numbersOnScreen = true;
    }
    screen.textContent = result;
    equalFlag = true;
    return result;
}