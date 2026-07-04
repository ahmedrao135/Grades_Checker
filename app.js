let percentage = Number(prompt("Enter Your Percentage To Check Your Grade!"))

if (percentage >= 90 && percentage <= 100) {
    alert("Your Grade is: A+");
} else if (percentage >= 80 && percentage <= 89) {
    alert("Your Grade is: A");
} else if (percentage >= 70 && percentage <= 79) {
    alert("Your Grade is: B");
} else if (percentage >= 60 && percentage <= 69) {
    alert("Your Grade is: C");
} else if (percentage >= 50 && percentage <= 59) {
    alert("Your Grade is: D");
} else if (percentage >= 40 && percentage <= 49) {
    alert("Your Grade is: E");
} else if (percentage >= 0 && percentage <= 39) {
    alert("You Failed");
} else {
    alert("Invalid Percentage")
}