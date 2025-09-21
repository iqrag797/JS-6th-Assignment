// Chapter: 31 to 34

// // Q1

// var date = new Date(21);
// document.write(Date);

// // Q2

// var month = currentMonth["January", "February", "March", "April", "May", "June", "July", "August", "September", "Ocotober", "November", "December"];
// alert(month[8]);

// // Q3

// // Get current date
// var today = new Date();

// var options = { weekday: 'long' };
// var dayName = today.toLocaleDateString('en-US', options);

// // Get first 3 letters
// var shortDay = dayName.substring(0, 3);

// alert(shortDay);

// // Q4

// // Get current date
// var today = new Date();

// // Get the day of the week (0 = Sunday, 6 = Saturday)
// var day = today.getDay();

// if (day === 0 || day === 6) {
//     alert("It's Fun day");
// } else {
//     alert("It's a working day");
// }

// // Q5

// var today = new Date();
// var day = today.getDate();

// if (day < 16) {
//     console.log("First fifteen days of the month");
// } else {
//     console.log("Last days of the month");
// }

// // Q7

// // Get the current date and time
// var now = new Date();

// var hour = now.getHours();

// if (hour < 12) {
//     alert("Its AM");
// } else {
//     alert("Its PM");
// }

// // Q8

// var laterDate = new Date(2021, 0, 0);

// console.log(laterDate);

// // Q9

// var ramadanStart = new Date("June 18, 2015");

// var today = new Date();

// var difference = today - ramadanStart;

// var daysPassed = Math.floor(difference / (1000 * 60 * 60 * 24));

// alert("Number of days passed since 1st Ramadan (June 18, 2015): " + daysPassed);

// // Q10

// var referenceDate = new Date("January 1, 1970 00:00:00 UTC");

// var targetDate = new Date("January 1, 2015 00:00:00 UTC");

// var diffMs = targetDate - referenceDate;

// var diffSec = Math.floor(diffMs / 1000);

// document.getElementById("result").innerText = diffSec + " seconds";

// // Q12

// var currentDate = new Date();

// currentDate.setFullYear(currentDate.getFullYear() - 100);

// alert("Date 100 years back: " + currentDate);

// // Q13

// var age = prompt("Please enter your age:");

// var currentYear = new Date().getFullYear();

// var birthYear = currentYear - age;

// document.write("You were born in the year: " + birthYear);