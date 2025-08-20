document.getElementById("btn").addEventListener("click", function () {
  let h = parseFloat(document.getElementById("height").value);
  let w = parseFloat(document.getElementById("weight").value);
  let r = document.getElementById("result");

  if (h > 0 && w > 0) {
    let bmi = (w / ((h / 100) ** 2)).toFixed(2);
    r.innerText = "Your BMI is " + bmi;
  } else {
    r.innerText = "Please enter valid numbers";
  }
});
