// Global variable for athlete name
const name = "Nala";

// Random event generator
const getRandEvent = () => {
  const random = Math.floor(Math.random() * 3);

  if (random === 0) {
    return "Marathon";
  } else if (random === 1) {
    return "Triathlon";
  } else {
    return "Pentathlon";
  }
};

// Training days calculator
const getTrainingDays = (event) => {
  let days;

  if (event === "Marathon") {
    days = 50;
  } else if (event === "Triathlon") {
    days = 100;
  } else if (event === "Pentathlon") {
    days = 200;
  }

  return days;
};

// Display event information
const logEvent = (name, event) => {
  console.log(`${name}'s event is: ${event}`);
};

// Display training time
const logTime = (name, days) => {
  console.log(`${name}'s time to train is: ${days} days`);
};

// Athlete 1
const event = getRandEvent();
const days = getTrainingDays(event);

logEvent(name, event);
logTime(name, days);

console.log("-------------------");

// Athlete 2
const event2 = getRandEvent();
const days2 = getTrainingDays(event2);
const name2 = "Warren";

logEvent(name2, event2);
logTime(name2, days2);