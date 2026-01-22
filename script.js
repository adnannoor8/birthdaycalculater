function birthdayDays() {
  let dob = document.getElementById("dob").value;

  if (dob === "") {
    document.getElementById("result").innerHTML = "Please select your birthday";
    return;
  }

  let today = new Date();
  let birthDate = new Date(dob);

  // next birthday year
  let nextBirthday = new Date(
    today.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate()
  );

  // agar birthday guzar chuki ho
  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  let diffTime = nextBirthday - today;
  let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  document.getElementById("result").innerHTML =
    "🎉 Your birthday is in <b>" + diffDays + "</b> days!";
}
