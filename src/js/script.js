const userName = prompt("Enter your name:");

let weeklyBudget = Number(prompt("Enter your weekly budget in Naira:"));

function calculateDaily(total) {
    return total / 7;
}

let dailyLimit = calculateDaily(weeklyBudget);

console.log("Name:", userName);
console.log("Weekly Budget: ₦" + weeklyBudget);
console.log("Daily Spending Limit: ₦" + dailyLimit.toFixed(2));

if (dailyLimit < 2000) {
    console.log("Financial Health: Avoid luxury expenses.");
} else if (dailyLimit >= 2000 && dailyLimit <= 10000) {
    console.log("Financial Health: You have a balanced budget.");
} else {
    console.log("Financial Health: Consider investing your surplus.");
}
