

//  Q-1

// city = prompt("Enter your city name")
// console.log(city);
// if (city== "karachi") {document.write("Welcome to the city of lights")   
// }
// ----------------------------------------


// Q-2

// gender = prompt("Enter Your Gender")
// console.log(gender);


// if (gender== "male") {document.write("Good Morning Sr")
// }
// if (gender== "female") {document.write("Good Morning Ma'am")
// }

// ------------------------------------------

// Q-3

// color = prompt("Enter the traffic color")
// color= color. toLowerCase();

// if (color=="red") {document.write("Must Stop");
// } else if (color=="yellow") {document.write("Ready To Move");
// } else if (color=="green") {document.write("Move Now");   
// }
// ------------------------------------------------

// Q-4

// let fuel= prompt("Enter Remaining Fuel In Car")
// fuel= Number (fuel);
// if (fuel<0.25) {document.write("Please refill the fuel in your car");    
// }

// ---------------------------------------------------

// Q-5

// a
// var a=4;
// if (++a === 5) {alert("Given Condition for the table is true")   }

// // b
// var b=82;
// if (b++ === 83)  { alert("Given condition for the b is true")
// }

// // c
// var c=12;
// if (c++ === 13) {alert("condition 1 is true");   
// }
// if (c=== 13) {alert("condition 2 is true");
// }
// if (++c <14) { alert("condotion 3 is true");
// }
// if (c=== 14) { alert("condition 4 is true");
// }


// // d
// var materialCost=20000;
// var laborCost=2000;
// var totalCost= materialCost + laborCost;

// if (totalCost===laborCost+materialCost) {
//     alert("The cost is equal");
// }

// // e
// if (true) {alert("True");
// }
// if (false) {alert("False");  
// }

// // f
// if ("car"<"cat") {
//     alert("Car is smaller than cat")
// }

// ----------------------------------------------------------

// Q-6

// var subject1=prompt("Enter Subject 1 name")
// var subject2=prompt("Enter Subject 2 name")
// var subject3=prompt("Enter Subject 3 name")



// var subject1Marks=Number(prompt("Enter Obtained Marks in "+ subject1 ))
// var subject2Marks=Number(prompt("Enter Obtained Marks in "+ subject2 ))
// var subject3Marks=Number(prompt("Enter Obtained Marks in "+ subject3))
 
// var totalMarks=100

// var subject1Percentage=subject1Marks/totalMarks * 100
// var subject2Percentage=subject2Marks/totalMarks * 100 
// var subject3Percentage=subject3Marks/totalMarks * 100

// var totalObtianedMarks= subject1Marks+subject2Marks+subject3Marks

// var totalPercentage=totalObtianedMarks/(totalMarks*3) * 100

// var gradeFinal=totalPercentage


// document.write("Total Marks in "  + subject1 + " is " + subject1Marks+ "<br>")

// document.write("Total Marks in "  + subject2 + " is " + subject2Marks+ "<br>")

// document.write("Total Marks in "  + subject3 + " is " + subject3Marks + "<br> "+ "<br> ")



// document.write("<h2> Result </h2>")


// document.write("<table>")
 

// document.write("<tr> <th>" + "Subject" + "</th> <th>" + "Obtained Marks" + "</th> <th>" + "Total Marks" + "</th> <th>" + "Percentage" + "</th> </tr>" )


// document.write("<tr><td>" + subject1 + "</td><td>" + subject1Marks+ "</td><td>" + totalMarks + "</td><td>" + subject1Percentage + "%" + "</td></tr>")

// document.write("<tr><td>" + subject2 + "</td><td>" + subject2Marks+ "</td><td>" + totalMarks + "</td><td>" + subject2Percentage + "%" + "</td></tr>")

// document.write("<tr><td>" + subject3 + "</td><td>" + subject3Marks+ "</td><td>" + totalMarks + "</td><td>" + subject3Percentage + "%" + "</td></tr>")


// document.write("<tr><td>" + "Total Marks" + "</td><td>" + totalObtianedMarks+ "</td><td>" + "300" + "</td><td>" + totalPercentage + "%" + "</td></tr>") 

// document.write("</table>")


// var gradeLetter;

// if (gradeFinal > 100) {
//     gradeLetter = "Invalid marks";
// } else if (gradeFinal >= 90) {
//     gradeLetter = "A++";
// } else if (gradeFinal >= 80) {
//     gradeLetter = "A+";
// } else if (gradeFinal >= 70) {
//     gradeLetter = "A";
// } else if (gradeFinal >= 60) {
//     gradeLetter = "B";
// } else if (gradeFinal >= 50) {
//     gradeLetter = "C";
// } else {
//     gradeLetter = "F";
// }

// document.write("<h1>Your Grade is " + gradeLetter + "</h1>");

// --------------------------------------------------

// Q-7

// var secretNumber= 7 ;
// userGuess = Number(prompt("Enter The Guess Number"))

// if (userGuess == secretNumber) {document.write("Bingo! Correct answer")    
// } else if ( userGuess+1 === secretNumber) {document.write("Close Enough To The Correct Answer ")   
// } else {document.write("Try Again !")}

// ----------------------------------------------------

// Q-8

// var userNumber= Number(prompt("Enter Number"))

// if (userNumber % 3 === 0) {document.write("Your number is divisble by 3")
// } else { document.write ("Your number is not divided by 3")

// }

// -------------------------------------------------------

// Q-9

// var userNumber= Number(prompt("Enter a number"))

// if (userNumber % 2 === 0) {
// document.write("Your number is even")    
// } else { document.write("Your number is odd") }

// ---------------------------------------------------------

// Q-10

// var userTemprature= Number(prompt("Enter your Temprature"))

// if (userTemprature >= 50) {document.write("Invalid Temprature")
// } else if (userTemprature >= 40) {
//     document.write("It's too hot outside")
// } else if (userTemprature >= 30) {
//     document.write("The weather today is normal")
// } else if (userTemprature >= 20) {
//     document.write("Today's weather is cool")
// } else if (userTemprature >= 10) {document.write("OMG! , Today;s weather is so cool ")   
// } else {document.write("Not Valid") }

// ------------------------------------------------------------

// Q-11

// var firstNumber= Number(prompt("Enter first number"));
// secondNumber= Number(prompt("Enter second number"));
// calculationSign=prompt("Enter operation (+, -, *, /, %)");

// var result;

// if (calculationSign === "+") { result= firstNumber + secondNumber
// } else if (calculationSign === "-") { result= firstNumber - secondNumber
// } else if (calculationSign === "*") {  result= firstNumber * secondNumber } else if (calculationSign === "/") { result= firstNumber / secondNumber
// } else if (calculationSign === "%") { result= firstNumber % secondNumber
// } else { document.write(result="Invalid Operator")}

// document.write(firstNumber + " " + calculationSign + " " + secondNumber + " = "  + result )