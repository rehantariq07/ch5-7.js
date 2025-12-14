// Assignment 5-7: Math Expressions

// 1 & 2. Basic Arithmetic Operations
var num1 = 10;
var num2 = 5;

var addition = num1 + num2;
var subtraction = num1 - num2;
var multiplication = num1 * num2;
var division = num1 / num2;
var modulus = num1 % num2;

document.write("<h3>1 & 2. Arithmetic Operations</h3>");
document.write("Sum of " + num1 + " and " + num2 + " is " + addition + "<br>");
document.write("Subtraction: " + num1 + " - " + num2 + " = " + subtraction + "<br>");
document.write("Multiplication: " + num1 + " × " + num2 + " = " + multiplication + "<br>");
document.write("Division: " + num1 + " ÷ " + num2 + " = " + division + "<br>");
document.write("Modulus: " + num1 + " % " + num2 + " = " + modulus + "<br><br>");

// 3. Variable declaration, initialization, increment, etc.
var number;
document.write("<h3>3. Value Stages</h3>");
document.write("Value after variable declaration is: " + number + "<br>");

number = 3;
document.write("Initial value: " + number + "<br>");

++number;
document.write("Value after increment is: " + number + "<br>");

number += 7;
document.write("Value after addition is: " + number + "<br>");

--number;
document.write("Value after decrement is: " + number + "<br>");

var remainder = number % 3;
document.write("The remainder is: " + remainder + "<br><br>");

// 4. Movie tickets cost
var ticketPrice = 600;
var tickets = 5;
var totalCost = ticketPrice * tickets;

document.write("<h3>4. Movie Tickets</h3>");
document.write("Total cost to buy " + tickets + " tickets to a movie is " + totalCost + " PKR<br><br>");

// 5. Multiplication Table (of 7)
var tableNumber = 7;
document.write("<h3>5. Multiplication Table of " + tableNumber + "</h3>");
for (var i = 1; i <= 10; i++) {
    document.write(tableNumber + " × " + i + " = " + (tableNumber * i) + "<br>");
}
document.write("<br>");

// 6. Temperature Converter
var celsius = 25;
var fahrenheitFromC = (celsius * 9/5) + 32;

var fahrenheit = 77;
var celsiusFromF = (fahrenheit - 32) * 5/9;

document.write("<h3>6. Temperature Converter</h3>");
document.write(celsius + "°C is " + fahrenheitFromC + "°F<br>");
document.write(fahrenheit + "°F is " + celsiusFromF.toFixed(2) + "°C<br><br>");

// 7. Shopping Cart Receipt
var priceItem1 = 650;
var priceItem2 = 100;
var qtyItem1 = 3;
var qtyItem2 = 7;
var shipping = 150;

var total = (priceItem1 * qtyItem1) + (priceItem2 * qtyItem2) + shipping;

document.write("<h3>7. Shopping Cart Receipt</h3>");
document.write("<p>Price of Item 1: " + priceItem1 + " PKR</p>");
document.write("<p>Quantity of Item 1: " + qtyItem1 + "</p>");
document.write("<p>Price of Item 2: " + priceItem2 + " PKR</p>");
document.write("<p>Quantity of Item 2: " + qtyItem2 + "</p>");
document.write("<p>Shipping Charges: " + shipping + " PKR</p><br>");
document.write("<h4>Total cost of your order is " + total + " PKR</h4><br>");

// 8. Marks Percentage
var totalMarks = 980;
var obtainedMarks = 804;
var percentage = (obtainedMarks / totalMarks) * 100;

document.write("<h3>8. Marks Percentage</h3>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br><br>");

// 9. Currency Conversion to PKR
var totalPKR = (10 * 104) + (25 * 28);

document.write("<h3>9. Currency Conversion</h3>");
document.write("Total Currency in PKR: " + totalPKR + " PKR<br><br>");

// 10. Arithmetic in single expression
var num = 7;
var result10 = ((num + 5) * 10) / 2;

document.write("<h3>10. Single Expression Arithmetic</h3>");
document.write("Result: " + result10 + "<br><br>");

// 11. Age Calculator
var currentYear = 2025;
var birthYear = 1995;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("<h3>11. Age Calculator</h3>");
document.write("They are either " + age2 + " or " + age1 + " years old<br><br>");

// 12. The Geometrizer
var radius = 12;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("<h3>12. The Geometrizer</h3>");
document.write("Radius of circle: " + radius + "<br>");
document.write("The circumference is: " + circumference.toFixed(3) + "<br>");
document.write("The area is: " + area.toFixed(3) + "<br><br>");

// 13. Increment/Decrement Operators
var a = 10;
document.write("<h3>13. Increment & Decrement Operators</h3>");
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write("....................................<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// 14. Explain the expression
var a14 = 2, b14 = 1;
var result14 = --a14 - --b14 + ++b14 + b14--;
// Step-by-step:
// --a14     → a=1 (pre-decrement)                → 1
// --a14 - --b14 → b=0 (pre-decrement)           → 1 - 0 = 1
// --a14 - --b14 + ++b14 → b=1 (pre-increment)   → 1 - 0 + 1 = 2
// --a14 - --b14 + ++b14 + b14-- → b=0 (post-decrement) → 2 + 1 = 3

document.write("<h3>14. Expression Evaluation</h3>");
document.write("a = " + a14 + "<br>");
document.write("b = " + b14 + "<br>");
document.write("result = " + result14 + "<br><br>");

// 15. Lifetime Supply Calculator
var favoriteSnack = "Oreo biscuits";
var currentAge = 15;
var maxAge = 85;
var amountPerDay = 2;
var yearsLeft = maxAge - currentAge;
var totalNeeded = amountPerDay * 365 * yearsLeft;

document.write("<h3>15. Lifetime Supply Calculator</h3>");
document.write("Favorite Snack: " + favoriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + amountPerDay + "<br><br>");
document.write("You will need " + totalNeeded + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge + "<br>");