import React, { useState } from "react";
import PhoneLayout from "../../components/PhoneLayout";
import "../../styles/Calculatrice.css";

export default function Calculatrice() {
    const [currentInput, setCurrentInput] = useState('0');
    const [previousInput, setPreviousInput] = useState('');
    const [operator, setOperator] = useState(null);
    const [shouldResetDisplay, setShouldResetDisplay] = useState(false);

    const appendNumber = (number) => {
        if (currentInput === '0' || shouldResetDisplay) {
            setCurrentInput(number);
            setShouldResetDisplay(false);
        } else {
            setCurrentInput(currentInput + number);
        }
    };

    const appendOperator = (op) => {
        if (operator !== null) {
            calculate();
        }
        setPreviousInput(currentInput);
        setOperator(op);
        setShouldResetDisplay(true);
    };

    const clearDisplay = () => {
        setCurrentInput('0');
        setPreviousInput('');
        setOperator(null);
        setShouldResetDisplay(false);
    };

    const deleteLast = () => {
        if (currentInput.length > 1) {
            setCurrentInput(currentInput.slice(0, -1));
        } else {
            setCurrentInput('0');
        }
    };

    const calculate = () => {
        if (operator === null || shouldResetDisplay) return;

        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        switch (operator) {
            case '+': result = prev + current; break;
            case '-': result = prev - current; break;
            case '*': result = prev * current; break;
            case '/':
                if (current === 0) {
                    alert("Erreur !");
                    clearDisplay();
                    return;
                }
                result = prev / current;
                break;
            default: return;
        }

        const formattedResult = String(Math.round(result * 10000) / 10000);
        setCurrentInput(formattedResult);
        setOperator(null);
        setShouldResetDisplay(true);
    };

    return (
        <PhoneLayout title="Calculatrice">
            <div className="calc-container">
                <div className="calc-display">{currentInput}</div>
                <div className="calc-grid">
                    <div className="calc-btn btn-clear" onClick={clearDisplay}>C</div>
                    <div className="calc-btn btn-blue" onClick={() => appendOperator('/')}>÷</div>
                    <div className="calc-btn btn-blue" onClick={() => appendOperator('*')}>×</div>
                    <div className="calc-btn btn-blue" onClick={deleteLast}>⌫</div>

                    <div className="calc-btn" onClick={() => appendNumber('7')}>7</div>
                    <div className="calc-btn" onClick={() => appendNumber('8')}>8</div>
                    <div className="calc-btn" onClick={() => appendNumber('9')}>9</div>
                    <div className="calc-btn btn-blue" onClick={() => appendOperator('-')}>-</div>

                    <div className="calc-btn" onClick={() => appendNumber('4')}>4</div>
                    <div className="calc-btn" onClick={() => appendNumber('5')}>5</div>
                    <div className="calc-btn" onClick={() => appendNumber('6')}>6</div>
                    <div className="calc-btn btn-blue" onClick={() => appendOperator('+')}>+</div>

                    <div className="calc-btn" onClick={() => appendNumber('1')}>1</div>
                    <div className="calc-btn" onClick={() => appendNumber('2')}>2</div>
                    <div className="calc-btn" onClick={() => appendNumber('3')}>3</div>
                    <div className="calc-btn" onClick={() => appendNumber('.')}>.</div>

                    <div className="calc-btn" onClick={() => appendNumber('0')}>0</div>
                    <div className="calc-btn btn-equal" onClick={calculate}>=</div>
                </div>
            </div>
        </PhoneLayout>
    );
}
