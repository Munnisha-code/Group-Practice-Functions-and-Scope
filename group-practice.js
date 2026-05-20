//. Task 1: Write a function to generate an attendee badge given a name and a
//role (e.g., "speaker," "attendee").

function generateBadge(name, role) {
    role = role.charAt(0).toUpperCase() + role.slice(1);

   console.log(`Name: ${name}, Role: ${role}`);

    let badge = `Name: ${name}, Role: ${role}`;
    return badge;
}
generateBadge("Alice", "speaker");

//Task 2: Write a function to calculate the total cost of the event given the number of attendees and the cost per attendee. If the number of attendees exceeds 100, apply a 10% discount to the total cost.

function calculateEventCost(attendees, costPerAttendee) {
    let total = attendees * costPerAttendee;

    if (attendees > 100) {
        total = total * 0.9; // 10% discount (original cost 100% after 10% discount the final amount is 90% so i convert 90% to decimal, it is 0.9)
    }

    return total;
}

console.log(calculateEventCost(120, 25));

//Task 3: Write a function to validate email addresses for attendee registrations. The function should return true if the email contains "@" and ".", and false otherwise.

function validateEmail(email) {
    if (email.includes("@") && email.includes(".")) {
        return true;
    } else {
        return false;
    }
}
console.log(validateEmail("test@gmail.com"));
console.log(validateEmail("testgmailcom"));
