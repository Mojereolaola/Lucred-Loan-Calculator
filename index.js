function Calculate() {
    let paymentHistory = parseFloat(document.getElementById("paymentHistory").value) ||0;
    let utilization = parseFloat(document.getElementById("utilization").value) ||0;
    let history = parseFloat(document.getElementById("history").value) ||0;
    let inquiries = parseFloat(document.getElementById("inquiries").value) ||0;

let score = 300;
  score += paymentHistory * 2;
  score += (100 - utilization) * 2;
  score += history * 15;
  score -= inquiries * 10;

  if (score > 850) score = 850;
  if (score < 300) score = 300;
  let rating = "Poor";
  let color = "red";

  if (score > 579) { 
    rating = "Fair";
    color = "orange";
  }
  
  if (score > 669) {
    rating = "Good";
    color = "yellowgreen";
  }

  if (score > 739) {
    rating = "Very Good";
    color = "green";
  }
  
  if (score > 799) {
    rating = "Excellent";
    color = "darkgreen";
  }

let percentage = ((score - 300) / (850 - 300)) * 360;


let circle = document.getElementById("circle");
circle.style.background = `conic-gradient(${color} ${percentage}deg, #eee ${percentage}deg)`;
circle.textContent = score;

    document.getElementById("creditScore").innerHTML = "Your Credit Score: " + score;
    document.getElementById("ratingText").innerHTML = "Rating: " + rating;
}
  