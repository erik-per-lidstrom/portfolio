const name = "Erik Lidström";
const role = "Frontend developer";

const wel = document.querySelector("#Welcome");
const about = document.querySelector("#about");
const form = document.querySelector("#hire-me-form");
const backBTN = document.querySelector("#backToTop");
const contaner = document.querySelector(".container");

wel.textContent = `wellcome to my portfolio my name is ${name} and i am a ${role}`;

// about me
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

const toggleSwitch = document.querySelector("#darkModeToggle");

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
// dinamic project
const project = [
  {
    h3: "project one",
    src: "",
    src2: "sample-video.mp4",
    type: "video/mp4",
    src3: "insert-video.ogg",
    type2: "video/ogg",
    alt: "",
    p: `Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae, qui natus cumque sapiente odio ipsum alias nisi cum laudantium rerum. mf,nfadjn,`,
    a: "",
  },
  {
    h3: "Project two",
    src: "./assets/image.png",
    src2: "",
    type: "",
    src3: "",
    type2: "",
    alt: "Screenshot of projekt two",
    p: `Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae, qui natus cumque sapiente odio ipsum alias nisi cum laudantium rerum. mf,nfadjn,`,
    a: "",
  },
  {
    h3: "Project three",
    src: "./assets/image.png",
    src2: "",
    type: "",
    src3: "",
    type2: "",
    alt: "Screenshot of projekt three",
    p: `Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae, qui natus cumque sapiente odio ipsum alias nisi cum laudantium rerum. mf,nfadjn,`,
    a: "",
  },

  {
    h3: "Project four",
    src: "./assets/image.png",
    src2: "",
    type: "",
    src3: "",
    type2: "",
    alt: "Screenshot of projekt four",
    p: `Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae qui natus cumque sapiente odio ipsum alias nisi cum laudantium rerum. mf,nfadjn,`,
    a: "",
  },
];
for (let i = 0; i < project.length; i++) {
  if (project[i].src === "") {
    const box = document.createElement("div");
    box.setAttribute("class", "box-project");
    box.innerHTML = ` 
    <h3>Project ${i + 1}</h3>
      <video controls autoplay muted loop width="320" height="240">
        <source src="${project[i].src2}" type="${project[i].type}" />
        <source src="${project[i].src3}" type="${project[i].type2}" />
        Your browser does not support the video tag.
      </video>
      <p>
        ${project[i].p}
      </p>
      <a href="${project[i].a}">link to project ${i + 1}</a>`;
    contaner.appendChild(box);
  } else {
    const box = document.createElement("div");
    box.setAttribute("class", "box-project");
    box.innerHTML = ` 
    <h3>Project ${i + 1}</h3>
      <img src="${project[i].src}" alt="${project[i].alt}" />
      <p>
        ${project[i].p}
      </p>
      <a href="${project[i].a}">link to project ${i + 1}</a>`;
    contaner.appendChild(box);
  }
}

// form submission
form.addEventListener("submit", logSubmit);
function logSubmit(event) {
  event.preventDefault();
  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;

  let isValid = true;

  if (name === "" || /\d/.test(name)) {
    alert("Please enter your name properly.");
    isValid = false;
  }

  if (email === "" || !email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email address.");
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully!");
  }
}
