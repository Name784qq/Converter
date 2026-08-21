// app.js
const { celsiusToF, fToCelsius } = require('./converter');
const chalk = require('chalk');

// Helper function to return a chalk color based on temperature in Celsius
const getTemperatureColor = (celsius) => {
    if (celsius <= 0) return chalk.hex('#00b4d8');  // Freezing: Light Blue
    if (celsius <= 15) return chalk.hex('#90be6d'); // Cool: Green
    if (celsius <= 28) return chalk.hex('#f9c74f'); // Warm: Yellow
    if (celsius < 40) return chalk.hex('#f8961e');  // Hot: Orange
    return chalk.hex('#d62828');                    // Boiling/Very Hot: Red
};

// 1. 25°C to °F
const temp1C = 25;
const color1 = getTemperatureColor(temp1C);
console.log(color1(`${temp1C}°C = ${celsiusToF(temp1C)}°F`));

// 2. 100°C to °F
const temp2C = 100;
const color2 = getTemperatureColor(temp2C);
console.log(color2(`${temp2C}°C = ${celsiusToF(temp2C)}°F`));

// 3. 98.6°F to °C
const temp3F = 98.6;
const temp3C = fToCelsius(temp3F); // Calculate Celsius first to determine color
const color3 = getTemperatureColor(temp3C);
console.log(color3(`${temp3F}°F = ${temp3C}°C`));