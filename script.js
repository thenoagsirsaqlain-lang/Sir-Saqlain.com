// Wait until the page loads
document.addEventListener("DOMContentLoaded", function () {
  // Change background color smoothly
  const body = document.body;
  const colors = ["#ff9a9e", "#fad0c4", "#a18cd1", "#fbc2eb", "#8fd3f4"];
  let colorIndex = 0;

  function changeBackground() {
    body.style.transition = "background 3s ease";
    body.style.background = colors[colorIndex];
    colorIndex = (colorIndex + 1) % colors.length;
  }

  setInterval(changeBackground, 5000);
  changeBackground();

  // Create greeting message
  const heading = document.createElement("h1");
  heading.textContent = "Welcome to Ahmad's Website!";
  heading.style.textAlign = "center";
  heading.style.color = "white";
  heading.style.textShadow = "2px 2px 10px black";
  heading.style.fontSize = "3em";
  heading.style.marginTop = "50px";
  document.body.appendChild(heading);

  // Create a paragraph with style
  const paragraph = document.createElement("p");
  paragraph.textContent =
    "This is your first interactive website created using HTML, CSS, and JavaS
