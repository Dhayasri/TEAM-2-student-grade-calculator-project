function hideAll() {
  document.querySelectorAll(".page").forEach((p) => p.classList.add("hidden"));
}

function showLogin() {
  hideAll();
  document.getElementById("loginPage").classList.remove("hidden");
}

function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    hideAll();
    document.getElementById("detailsPage").classList.remove("hidden");
  } else {
    document.getElementById("loginError").innerText = "Invalid Login";
  }
}

function showMarks() {
  hideAll();
  document.getElementById("marksPage").classList.remove("hidden");
}

function calculate() {
  let name = document.getElementById("studentName").value;
  let rollno = document.getElementById("rollno").value;
  let cls = document.getElementById("studentClass").value;

  let m1 = Number(document.getElementById("m1").value);
  let m2 = Number(document.getElementById("m2").value);
  let m3 = Number(document.getElementById("m3").value);
  let m4 = Number(document.getElementById("m4").value);
  let m5 = Number(document.getElementById("m5").value);

  let total = m1 + m2 + m3 + m4 + m5;
  let percent = total / 5;

  let grade =
    percent >= 90
      ? "A+"
      : percent >= 80
        ? "A"
        : percent >= 70
          ? "B"
          : percent >= 60
            ? "C"
            : "Fail";

  let remarks =
    percent >= 90
      ? "Excellent Performance!"
      : percent >= 80
        ? "Very Good Work!"
        : percent >= 70
          ? "Good, Keep Improving!"
          : percent >= 60
            ? "Satisfactory – Needs More Practice."
            : "Poor Performance – Work Harder!";

  hideAll();
  document.getElementById("resultPage").classList.remove("hidden");

  document.getElementById("resultName").innerText = "Name: " + name;
  document.getElementById("rollno").innerText = "rollno: " + rollno;
  document.getElementById("resultClass").innerText = "Class: " + cls;
  document.getElementById("resultTotal").innerText = "Total Marks: " + total;
  document.getElementById("resultPercent").innerText =
    "Percentage: " + percent.toFixed(2);
  document.getElementById("resultGrade").innerText = "Grade: " + grade;

  document.getElementById("resultRemarks").innerText = "Remarks: " + remarks;
}
