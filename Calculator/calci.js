class SmartCalculator {//call apply bind
    constructor() {
        this.cache = {};
    }

    generateKey(a, b, operation) {
        return `${operation}_${a}_${b}`;
    }

    calculate(a, b, operation) {
        const key = this.generateKey(a, b, operation);

        if (this.cache[key] !== undefined) {
            return { result: this.cache[key], cached: true };
        }

        let result;

        switch (operation) {
            case "add": 
                result = a + b; 
                break;
            case "subtract": 
                result = a - b; 
                break;
            case "multiply": 
                result = a * b; 
                break;
            case "divide":
                if (b === 0) return { error: "Cannot divide by zero" };
                result = a / b;
                break;
            case "modulus": 
                result = a % b; 
                break;
            default: 
                return { error: "Invalid operation" };
        }

        this.cache[key] = result;

        return { result, cached: false };
    }
}

const calc = new SmartCalculator();

function handleCalc(operation) {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    const output = document.getElementById("result");
    if (isNaN(a) || isNaN(b)) {
        output.innerText = "Please enter valid numbers";
        return;
    }
    const res = calc.calculate(a, b, operation);

    if (res.error) {
        output.innerText = res.error;
    } else {
        output.innerText = res.cached? 
            `Result: ${res.result} (from cache)`
            : `Result: ${res.result} (calculated)`;
    }
}
