const display = document.getElementById("show");
const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            display.value = "";
        } 
        else if (value === "=") {
            try {
                let expression = display.value;

                expression = expression.replace(/\^/g, "**");

                display.value = eval(expression);
            } catch (error) {
                display.value = "Error";
            }
        } 
        else {
            display.value += value;
        }
    });
});