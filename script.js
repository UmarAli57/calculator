let body = document.body;
let screen = document.querySelector(".screen .main");
let prevScreen = document.querySelector(".screen .previous");
let syntaxError = document.querySelector(".screen span.syntax-error");

let buttons = document.querySelectorAll(".buttons span");
let equalBtn = document.querySelector(".buttons span#equal");

const allowedChars = ["0", "00", '1', '2', '3', '4', '5', '6', '7', '8', '9', '-', '/', "+", '*', '.'];

let themeToggler = document.querySelector(".theme-toggler");
const DEFAULT_THEME = "light";
const THEME_KEY = "theme";

themeToggler.addEventListener("click", function (){
    let currTheme = localStorage.getItem(THEME_KEY)?.toLowerCase() || DEFAULT_THEME;
    let changeTheme = currTheme === DEFAULT_THEME ? "dark" : DEFAULT_THEME;
    body.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, changeTheme);
});

window.addEventListener("load", function (){
    let theme = localStorage.getItem(THEME_KEY)?.toLowerCase() || DEFAULT_THEME;
    if (theme !== DEFAULT_THEME){
        body.classList.add(theme);
    }
    
    if (screen.innerText === "") {
        disabledBtn(equalBtn);
    } else {
        enableBtn(equalBtn);
    }
});


buttons.forEach((btn) => {
    btn.addEventListener("click", function (){
        if (btn.id === "backspace"){
            screen.classList.remove("error");
            disabledSyntaxError(syntaxError);
            
            if (screen.innerText === ""){
                prevScreen.innerText = "";
            }
            screen.innerText = screen.innerText.slice(0, -1);
        }
        else if (btn.id === "clear"){
            prevScreen.innerText = "";
            screen.innerText = "";
            // disabling syntax error message
            screen.classList.remove("error");
            disabledSyntaxError(syntaxError);
        }
        else if (btn.id === "equal"){
            if (screen.innerText !== ""){
                if (!validateCalcPattern(screen.innerText)){
                    screen.classList.add("error");
                    enableSyntaxError(syntaxError);
                }
                else{
                    screen.classList.remove("error");
                    disabledSyntaxError(syntaxError);

                    let calc = screen.innerText;
                    let res = String(eval(calc));
                    let float = res.split(".")[1]; // it can also be undefined

                    if (float){
                        // check if floating point is greater than 3
                        if (float.length > 3) {
                            res = Number(res).toFixed(3);
                        }
                    }
                    screen.innerText = res;
                    prevScreen.innerText = calc;
                }
            }
        }
        else if (allowedChars.includes(btn.innerText)){
            screen.innerText += btn.innerText;
            screen.innerText = setOperator(setDotPattern(screen.innerText));
        }
        
        if (screen.innerText === "") {
            disabledBtn(equalBtn);
        } else {
            enableBtn(equalBtn);
        }
    });
});

const numNames = ["zero", "one", "two", 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

document.addEventListener("keydown", function (e){
    let key;
    if (e.key === "c"){
        key = "clear";
    }
    else if (e.code === "Backspace"){
        key = "backspace";
    }
    else if (e.code === "Enter"){
        key = "equal";
    }
    else if (e.key === "-"){
        key = "minus";
    }
    else if (e.key === "="){
        key = "plus";
    }
    else if (e.key == "*"){
        key = "multiply";
    }
    else if (e.key == "/"){
        key = "divide";
    }
    else if (e.key === "."){
        key = "dot";
    }
    else if (numNames[e.key]){
        key = numNames[e.key];
    } 
    else{
        return;
    }
    let clicked = document.querySelector(`#${key}`);
    clicked.classList.add("active");
    clicked.click();
    setTimeout(() => {
        clicked.classList.remove("active");
    }, 70);
});


/**
 * Validate calculative pattern; if pattern matches it return's true, else false.
 * @param {string} calc - calculative string
 * @returns {boolean}
 */
function validateCalcPattern(calc){
    const pattern = /^\-?\d+(\.\d+)?([\/\-\+\*]\d+(\.\d+)?)*$/;
    return pattern.test(calc);
}

/**
 * This convert those pattern .023829-.2829 to 0.23829-0.2829
 * @param {string} calc - calculative string
 * @returns {string}
 */
function setDotPattern(calc){
    let pattern = /(?<!\d)\.(?=\d?)/g;
    return calc.replaceAll(pattern, "0.");
}

/**
 * This convert those pattern 6882-+2839 to 6882+2839
 * @param {string} calc - calculative string
 * @returns {string}
 */
function setOperator(calc){
    let pattern = /[\/\+\-\*]{2,}$/;
    return calc.replace(pattern, calc[calc.length - 1]);
}

function disabledBtn(btnObj){
    btnObj.classList.add("disabled");
}

function enableBtn(btnObj){
    btnObj.classList.remove("disabled");
}

function enableSyntaxError(node){
    node.classList.add("error");
    node.classList.remove("hidden");
}

function disabledSyntaxError(node){
    node.classList.add("hidden");
    node.classList.remove("error");
}