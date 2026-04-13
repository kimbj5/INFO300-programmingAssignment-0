var readLineSync = require('readline-sync');

var currentAverage = readLineSync.questionFloat("What is your current average? ");
while (currentAverage < 0 || currentAverage > 100) {
    console.log("Invalid. Score must be between 0 and 100.");
    currentAverage = readLineSync.questionFloat("What is your current average? ");
}

var scores = [];

while (true) {
    var score = readLineSync.questionFloat("Enter a hypothetical final exam score (or -1 to stop): ");
    
    if (score === -1) {
        break;
    } else if (score < 0 || score > 100) {
        console.log("Invalid. Score must be between 0 and 100.");
    } else {
        scores.push(score);
    }
}

console.log("\n--- Grade Forecast Report ---");

for (var i = 0; i < scores.length; i++) {
    var finalAverage = (currentAverage * 0.75) + (scores[i] * 0.25);
    
    var letterGrade = "";
    if (finalAverage > 89.5) {
        letterGrade = "A";
    } else if (finalAverage > 79.5) {
        letterGrade = "B";
    } else if (finalAverage > 69.5) {
        letterGrade = "C";
    } else if (finalAverage > 59.5) {
        letterGrade = "D";
    } else {
        letterGrade = "F";
    }
    
    var trend = "";
    if (finalAverage > currentAverage) {
        trend = "improved";
    } else if (finalAverage < currentAverage) {
        trend = "declined";
    } else {
        trend = "stayed the same";
    }
    
    console.log("\nHypothetical exam score: " + scores[i]);
    console.log("Final course average: " + finalAverage.toFixed(2));
    console.log("Letter grade: " + letterGrade);
    console.log("Your grade has " + trend);
}