const name = "Erik Lidström";
const role = "Frontend developer";

const wel = document.getElementById("Welcome");
const about = document.getElementById("about");
const form = document.getElementById("hire-me-form");
const backBTN = document.getElementById("backToTop");

wel.textContent = `wellcome to my portfolio my name is ${name} and i am a ${role}`;

const aboutme = {
  name: "Erik Lidström",
  age: 18,
  skills: ["HTML", "CSS", "Javascript"],
  location: "Stockholm",
};

for (const item in aboutme) {
  if (item == "skills") {
    const pskill = document.createElement("p");
    pskill.textContent = `${item}:`;
    about.append(pskill);

    const ul = document.createElement("ul");
    about.append(ul);

    for (const sk of aboutme.skills) {
      console.log(sk);
      const li = document.createElement("li");
      li.textContent = sk;
      ul.append(li);
    }
  } else {
    console.log(item, aboutme[item]);
    const pskill = document.createElement("p");
    pskill.textContent = `${item}: ${aboutme[item]}`;
    about.append(pskill);
  }
}
// dark mode toggle
let darkmode = localStorage.getItem("darkmode");

if (darkmode === "active") {
  enabaledarkmode();
}

const toggleSwitch = document.getElementById("darkModeToggle");

toggleSwitch.addEventListener("click", Switchthem);

function Switchthem() {
  let darkmode = localStorage.getItem("darkmode");
  darkmode !== "active" ? enabaledarkmode() : disebaledarkmode();
}
function enabaledarkmode() {
  document.body.classList.add("darkmode");
  localStorage.setItem("darkmode", "active");
}
function disebaledarkmode() {
  document.body.classList.remove("darkmode");
  localStorage.setItem("darkmode", null);
}
// back to top button
function Backtop() {
  globalThis.scrollTo({ top: 0, left: 0, behavior: "smooth" });
}
backBTN.addEventListener("click", Backtop);

document.addEventListener("scroll", () => {
  if (globalThis.scrollY > 300) {
    backBTN.style.display = "block";
  } else {
    backBTN.style.display = "none";
  }
});

// form submission
form.addEventListener("submit", logSubmit);
function logSubmit(event) {
  const formname = document.getElementById("name").value;
  alert(`Hello ${formname} i will get back to you as soon as i can`);
  event.preventDefault();
}
