class ScientificCalculator {
    constructor(prevElement, currElement) {
        this.prevElement = prevElement;
        this.currElement = currElement;
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldReset = false;
        this.angleMode = 'rad';
        this.init();
    }

    init() {
        this.clear();
        this.updateDisplay();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldReset = false;
    }

    delete() {
        if (this.currentOperand === '0') return;
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    appendNumber(number) {
        if (this.shouldReset) {
            this.currentOperand = '';
            this.shouldReset = false;
        }
        
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }
    }

    chooseOperation(op) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = op;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        let result;
        const prev = parseFloat(this.previousOperand);
        const curr = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(curr)) return;
        
        switch (this.operation) {
            case '+': result = prev + curr; break;
            case '-': result = prev - curr; break;
            case '*': result = prev * curr; break;
            case '/': 
                if (curr === 0) {
                    this.showError("Cannot divide by zero!");
                    return;
                }
                result = prev / curr;
                break;
            case 'mod':  // ✅ ሞጁለስ እዚህ ተጨምሯል!
                if (curr === 0) {
                    this.showError("Cannot calculate modulus by zero!");
                    return;
                }
                result = prev % curr;
                break;
            default: return;
        }
        
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldReset = true;
    }

    // ============ SCIENTIFIC FUNCTIONS ============

    calculatePercentage() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        value = value / 100;
        this.currentOperand = value.toString();
        this.shouldReset = true;
    }

    calculateSin() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        if (this.angleMode === 'deg') value = value * Math.PI / 180;
        let result = Math.sin(value);
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateCos() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        if (this.angleMode === 'deg') value = value * Math.PI / 180;
        let result = Math.cos(value);
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateTan() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        if (this.angleMode === 'deg') value = value * Math.PI / 180;
        let result = Math.tan(value);
        if (Math.abs(result) > 1e10) {
            this.showError("tan undefined at this angle");
            return;
        }
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateArcSin() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        if (value < -1 || value > 1) {
            this.showError("asin domain: [-1, 1]");
            return;
        }
        let result = Math.asin(value);
        if (this.angleMode === 'deg') result = result * 180 / Math.PI;
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateArcCos() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        if (value < -1 || value > 1) {
            this.showError("acos domain: [-1, 1]");
            return;
        }
        let result = Math.acos(value);
        if (this.angleMode === 'deg') result = result * 180 / Math.PI;
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateArcTan() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        let result = Math.atan(value);
        if (this.angleMode === 'deg') result = result * 180 / Math.PI;
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateLog() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        if (value <= 0) {
            this.showError("log domain: x > 0");
            return;
        }
        let result = Math.log10(value);
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateLn() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        if (value <= 0) {
            this.showError("ln domain: x > 0");
            return;
        }
        let result = Math.log(value);
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateSqrt() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        if (value < 0) {
            this.showError("√ domain: x ≥ 0");
            return;
        }
        let result = Math.sqrt(value);
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateCbrt() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        let result = Math.cbrt(value);
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateSquare() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        let result = value * value;
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateCube() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        let result = value * value * value;
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculatePower() {
        if (this.operation === '^') {
            this.computePower();
        } else {
            if (this.previousOperand !== '') {
                this.computePower();
            }
            this.operation = '^';
            this.previousOperand = this.currentOperand;
            this.currentOperand = '';
        }
    }

    computePower() {
        let base = parseFloat(this.previousOperand);
        let exponent = parseFloat(this.currentOperand);
        if (isNaN(base) || isNaN(exponent)) return;
        
        let result = Math.pow(base, exponent);
        if (!isFinite(result)) {
            this.showError("Result too large");
            return;
        }
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldReset = true;
    }

    calculateExp() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        let result = Math.exp(value);
        if (!isFinite(result)) {
            this.showError("Result too large");
            return;
        }
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateFactorial() {
        let n = parseFloat(this.currentOperand);
        if (isNaN(n)) return;
        if (n < 0 || !Number.isInteger(n)) {
            this.showError("Factorial: n ≥ 0 integer only");
            return;
        }
        if (n > 170) {
            this.showError("Number too large");
            return;
        }
        
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        this.currentOperand = result.toString();
        this.shouldReset = true;
    }

    calculateReciprocal() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        if (value === 0) {
            this.showError("1/0 undefined");
            return;
        }
        let result = 1 / value;
        this.currentOperand = Math.round(result * 1000000) / 1000000;
        this.shouldReset = true;
    }

    calculateAbsolute() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        let result = Math.abs(value);
        this.currentOperand = result.toString();
        this.shouldReset = true;
    }

    calculateFloor() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        let result = Math.floor(value);
        this.currentOperand = result.toString();
        this.shouldReset = true;
    }

    calculateCeil() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        let result = Math.ceil(value);
        this.currentOperand = result.toString();
        this.shouldReset = true;
    }

    calculateRound() {
        let value = parseFloat(this.currentOperand);
        if (isNaN(value)) return;
        let result = Math.round(value);
        this.currentOperand = result.toString();
        this.shouldReset = true;
    }

    addPi() {
        this.appendNumber(Math.PI.toString());
    }

    addE() {
        this.appendNumber(Math.E.toString());
    }

    setAngleMode(mode) {
        this.angleMode = mode;
    }

    showError(message) {
        const display = document.querySelector('.display');
        display.classList.add('error');
        setTimeout(() => display.classList.remove('error'), 300);
        console.error(message);
    }

    updateDisplay() {
        this.currElement.textContent = this.currentOperand;
        if (this.operation != null) {
            this.prevElement.textContent = `${this.previousOperand} ${this.operation}`;
        } else {
            this.prevElement.textContent = '';
        }
    }
}

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    const prevElement = document.getElementById('previousOperand');
    const currElement = document.getElementById('currentOperand');
    const calculator = new ScientificCalculator(prevElement, currElement);

    let currentMode = 'basic';
    const basicBtns = document.querySelector('.basic-buttons');
    const scientificBtns = document.querySelector('.scientific-buttons');
    const modeBtns = document.querySelectorAll('.mode-btn');

    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (btn.dataset.mode === 'basic') {
                basicBtns.classList.remove('hidden');
                scientificBtns.classList.add('hidden');
                currentMode = 'basic';
            } else {
                basicBtns.classList.add('hidden');
                scientificBtns.classList.remove('hidden');
                currentMode = 'scientific';
            }
        });
    });

    document.querySelectorAll('.btn-number').forEach(btn => {
        btn.addEventListener('click', () => {
            calculator.appendNumber(btn.dataset.number);
            calculator.updateDisplay();
        });
    });

    document.querySelectorAll('.btn-operator').forEach(btn => {
        btn.addEventListener('click', () => {
            const op = btn.dataset.operator;
            calculator.chooseOperation(op);
            calculator.updateDisplay();
        });
    });

    document.querySelector('[data-action="clear"]').addEventListener('click', () => {
        calculator.clear();
        calculator.updateDisplay();
    });

    document.querySelector('[data-action="delete"]').addEventListener('click', () => {
        calculator.delete();
        calculator.updateDisplay();
    });

    document.querySelector('[data-action="equals"]').addEventListener('click', () => {
        if (calculator.operation === '^') {
            calculator.computePower();
        } else {
            calculator.compute();
        }
        calculator.updateDisplay();
    });

    document.querySelector('[data-action="percent"]').addEventListener('click', () => {
        calculator.calculatePercentage();
        calculator.updateDisplay();
    });

    const scientificFunctions = {
        'sin': () => calculator.calculateSin(),
        'cos': () => calculator.calculateCos(),
        'tan': () => calculator.calculateTan(),
        'asin': () => calculator.calculateArcSin(),
        'acos': () => calculator.calculateArcCos(),
        'atan': () => calculator.calculateArcTan(),
        'log': () => calculator.calculateLog(),
        'ln': () => calculator.calculateLn(),
        'sqrt': () => calculator.calculateSqrt(),
        'cbrt': () => calculator.calculateCbrt(),
        'square': () => calculator.calculateSquare(),
        'cube': () => calculator.calculateCube(),
        'power': () => calculator.calculatePower(),
        'exp': () => calculator.calculateExp(),
        'factorial': () => calculator.calculateFactorial(),
        'reciprocal': () => calculator.calculateReciprocal(),
        'abs': () => calculator.calculateAbsolute(),
        'floor': () => calculator.calculateFloor(),
        'ceil': () => calculator.calculateCeil(),
        'round': () => calculator.calculateRound(),
        'pi': () => calculator.addPi(),
        'e': () => calculator.addE(),
        'rad': () => {
            calculator.setAngleMode('rad');
            calculator.showError('Mode: RADIAN');
        },
        'deg': () => {
            calculator.setAngleMode('deg');
            calculator.showError('Mode: DEGREE');
        }
    };

    document.querySelectorAll('[data-scientific]').forEach(btn => {
        btn.addEventListener('click', () => {
            const func = btn.dataset.scientific;
            if (scientificFunctions[func]) {
                scientificFunctions[func]();
                calculator.updateDisplay();
            }
        });
    });

    // ✅ Keyboard Support ሞጁለስ ተጨምሮበታል
    document.addEventListener('keydown', (e) => {
        const key = e.key;
        if (/[0-9]/.test(key)) {
            calculator.appendNumber(key);
            calculator.updateDisplay();
        } else if (key === '.') {
            calculator.appendNumber('.');
            calculator.updateDisplay();
        } else if (key === '+' || key === '-' || key === '*' || key === '/') {
            let op = key;
            calculator.chooseOperation(op);
            calculator.updateDisplay();
        } else if (key === '%' || key === 'm') {  // ✅ ሞጁለስ እዚህ!
            calculator.chooseOperation('mod');
            calculator.updateDisplay();
        } else if (key === 'Enter' || key === '=') {
            if (calculator.operation === '^') {
                calculator.computePower();
            } else {
                calculator.compute();
            }
            calculator.updateDisplay();
        } else if (key === 'Escape') {
            calculator.clear();
            calculator.updateDisplay();
        } else if (key === 'Backspace') {
            calculator.delete();
            calculator.updateDisplay();
        } else if (key === 's') {
            calculator.calculateSin();
            calculator.updateDisplay();
        } else if (key === 'c') {
            calculator.calculateCos();
            calculator.updateDisplay();
        } else if (key === 't') {
            calculator.calculateTan();
            calculator.updateDisplay();
        } else if (key === 'l') {
            calculator.calculateLog();
            calculator.updateDisplay();
        } else if (key === 'r') {
            calculator.calculateSqrt();
            calculator.updateDisplay();
        } else if (key === '^') {
            calculator.calculatePower();
            calculator.updateDisplay();
        }
    });
});