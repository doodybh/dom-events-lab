const displayElement = document.querySelector('.display');
const numberElements = document.querySelectorAll('.number');
const buttonElements = document.querySelectorAll('.button');
const operatorElements = document.querySelectorAll('.operator');
const equalsElement = document.querySelector('.equals');

let num1 = '';
let num2 = '';
let operator = '';
let flag = false;

displayElement.textContent = 0;

buttonElements.forEach(button => {
    button.addEventListener('click', () => {
        console.log(button.textContent)

        if (button.classList.contains('number') && !flag) {
            num1 += button.textContent;
            displayElement.textContent = num1;
        } else if (button.textContent == 'C') {
            num1 = '';
            num2 = '';
            operator = '';
            flag = false;
            displayElement.textContent = 0;
        } else if (button.textContent == '=') {
            switch (operator) {
                case '+':
                    displayElement.textContent = Number(num1) + Number(num2);
                    break;
                case '-':
                    displayElement.textContent = Number(num1) - Number(num2);
                    break;
                case '*':
                    displayElement.textContent = Number(num1) * Number(num2);
                    break;
                case '/':
                    displayElement.textContent = Number(num1) / Number(num2);
                    break;

            }
            num1 = '';
            num2 = '';
            operator = '';
            flag = false;
        } else if (button.classList.contains('operator')) {
            flag = true
            operator = button.textContent
            displayElement.textContent = operator;

        } else if (button.classList.contains('number') && flag) {
            num2 += button.textContent;
            displayElement.textContent = num2;
        }


    })



});



