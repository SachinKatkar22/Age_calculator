
const result = document.getElementById("btn");
const input = document.getElementById("birthday");
const output = document.getElementById("result");

function calculateAge() {
  const birthdayValue = input.value;
  if (birthdayValue === "") {
    alert("Please enter your birthday date");
  } else {
     const currentDate = new Date();
  const birthdayDate = new Date(birthdayValue);
  let age = currentDate.getFullYear() - birthdayDate.getFullYear();
  const month = currentDate.getMonth() - birthdayDate.getMonth();
  const curentmonth=currentDate.getMonth() - birthdayDate.getMonth();

  if (
    month < 0 ||
    (month === 0 && currentDate.getDate() < birthdayDate.getDate())||currentDate.getFullYear() < birthdayDate.getFullYear()
  ) {
  output.innerText = `enter a correct age`;
  }
  else{
    if(curentmonth!=0){
       output.innerText = `Your age is ${age > 1 ?  `${age} years and ${curentmonth} months`: `${curentmonth} months`} old`;
 
    }else{
       output.innerText = `Your age is ${age} years old`

    }
   
  }

  
   
  }
}

result.addEventListener("click", calculateAge);

 

  
