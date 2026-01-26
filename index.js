
const result = document.getElementById("btn");
const input = document.getElementById("birthday");
const output = document.getElementById("result");

function calculateAge() {
  const birthdayValue = input.value;
  if (birthdayValue === "") {
    alert("Please enter your birthday date");
    return;
  }

  const currentDate = new Date();
  const birthdayDate = new Date(birthdayValue);

  // Check if the date is in the future
  if (birthdayDate > currentDate) {
    output.innerText = `Please enter a date in the past`;
    return;
  }

  let years = currentDate.getFullYear() - birthdayDate.getFullYear();
  let months = currentDate.getMonth() - birthdayDate.getMonth();

  // Logic adjustment: If the current month is before the birth month, 
  // or it's the birth month but the day hasn't arrived yet.
  if (months < 0 || (months === 0 && currentDate.getDate() < birthdayDate.getDate())) {
    years--; // Subtract a year because the birthday hasn't happened yet
    months += 12; // Add 12 months to fix the negative month value
  }
  
  // Final check for day-of-month adjustment
  if (currentDate.getDate() < birthdayDate.getDate()) {
    months--;
  }

  // Formatting the output
  if (years > 0) {
    output.innerText = `Your age is ${years} year(s) and ${months} month(s) old`;
  } else {
    output.innerText = `Your age is ${months} month(s) old`;
  }
}
result.addEventListener("click", calculateAge);

  
