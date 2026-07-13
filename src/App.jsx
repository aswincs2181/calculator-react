import React, { useState } from 'react';

export default function SimpleCalculator() {
  const [display, setDisplay] = useState('0');

  // This function runs whenever a button is clicked
  const handleClick = (value) => {
    if (value === 'C') {
      setDisplay('0'); // Clear the screen
    } else if (value === '=') {
      try {
        // Fix the math symbols so JavaScript understands them
        const mathEquation = display.replace(/×/g, '*').replace(/÷/g, '/');
        // Calculate the answer and turn it back into text
        setDisplay(String(eval(mathEquation))); 
      } catch (error) {
        setDisplay('Error');
      }
    } else {
      // If the screen shows 0, replace it. Otherwise, add the new button click to the end.
      if (display === '0' || display === 'Error') {
        setDisplay(value);
      } else {
        setDisplay(display + value);
      }
    }
  };

  return (
    <div style={styles.pageBackground}>
      {/* The main calculator box */}
      <div style={styles.calculatorBox}>
        
        {/* The screen that shows the numbers */}
        <div style={styles.screen}>
          {display}
        </div>

        {/* Row 1 */}
        <div style={styles.row}>
          <button onClick={() => handleClick('C')} style={styles.clearButton}>C</button>
          <button onClick={() => handleClick('(')} style={styles.greyButton}>(</button>
          <button onClick={() => handleClick(')')} style={styles.greyButton}>)</button>
          <button onClick={() => handleClick('÷')} style={styles.orangeButton}>÷</button>
        </div>

        {/* Row 2 */}
        <div style={styles.row}>
          <button onClick={() => handleClick('7')} style={styles.numberButton}>7</button>
          <button onClick={() => handleClick('8')} style={styles.numberButton}>8</button>
          <button onClick={() => handleClick('9')} style={styles.numberButton}>9</button>
          <button onClick={() => handleClick('×')} style={styles.orangeButton}>×</button>
        </div>

        {/* Row 3 */}
        <div style={styles.row}>
          <button onClick={() => handleClick('4')} style={styles.numberButton}>4</button>
          <button onClick={() => handleClick('5')} style={styles.numberButton}>5</button>
          <button onClick={() => handleClick('6')} style={styles.numberButton}>6</button>
          <button onClick={() => handleClick('-')} style={styles.orangeButton}>-</button>
        </div>

        {/* Row 4 */}
        <div style={styles.row}>
          <button onClick={() => handleClick('1')} style={styles.numberButton}>1</button>
          <button onClick={() => handleClick('2')} style={styles.numberButton}>2</button>
          <button onClick={() => handleClick('3')} style={styles.numberButton}>3</button>
          <button onClick={() => handleClick('+')} style={styles.orangeButton}>+</button>
        </div>

        {/* Row 5 */}
        <div style={styles.row}>
          <button onClick={() => handleClick('0')} style={styles.zeroButton}>0</button>
          <button onClick={() => handleClick('.')} style={styles.numberButton}>.</button>
          <button onClick={() => handleClick('=')} style={styles.orangeButton}>=</button>
        </div>

      </div>
    </div>
  );
}

// Simple CSS design properties
const styles = {
  pageBackground: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f0f2f5', // Soft light-grey background for the page
  },
  calculatorBox: {
    backgroundColor: '#29a755', // Sleek dark calculator body
    padding: '20px',
    borderRadius: '20px',       // Rounded corners
    boxShadow: '0px 10px 25px rgba(0,0,0,0.3)', // Adds a nice shadow drop
    width: '320px',
  },
  screen: {
    backgroundColor: '#333333',
    color: '#ffffff',
    fontSize: '2.5rem',
    textAlign: 'right',
    padding: '15px',
    borderRadius: '10px',
    marginBottom: '20px',
    overflowX: 'auto',          // Allows scrolling if the number gets too long
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px',       // Spaces out the rows cleanly
  },
  // Base style for buttons
  numberButton: {
    width: '60px',
    height: '60px',
    borderRadius: '15px',
    border: 'none',
    fontSize: '1.4rem',
    backgroundColor: '#494444', // Dark grey for numbers
    color: 'white',
    cursor: 'pointer',
  },
  orangeButton: {
    width: '60px',
    height: '60px',
    borderRadius: '15px',
    border: 'none',
    fontSize: '1.4rem',
    backgroundColor: '#ff9f0a', // Orange for math actions (+, -, =, etc)
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  clearButton: {
    width: '60px',
    height: '60px',
    borderRadius: '15px',
    border: 'none',
    fontSize: '1.4rem',
    backgroundColor: '#ff0f0f', // Light grey for the Clear button
    color: 'black',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  greyButton: {
    width: '60px',
    height: '60px',
    borderRadius: '15px',
    border: 'none',
    fontSize: '1.4rem',
    backgroundColor: '#707070',
    color: 'white',
    cursor: 'pointer',
  },
  zeroButton: {
    width: '132px',             // Makes the '0' button wider to look nicely balanced
    height: '60px',
    borderRadius: '15px',
    border: 'none',
    fontSize: '1.4rem',
    backgroundColor: '#5a5656',
    color: 'white',
    cursor: 'pointer',
    textAlign: 'left',
    paddingLeft: '25px',
  }
};