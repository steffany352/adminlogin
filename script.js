const form = document.querySelector(".login-form");
const message = document.querySelector(".message");
const toggle = document.querySelector(".toggle-password");
const passwordInput = document.getElementById("password");
const button = form.querySelector("button");

// Your personal credentials
const MY_NAME = "Aluko Kikidaope Stephanie";
const MY_EMAIL = "kikialuko2008@gmail.com";   // replace with your real email
const MY_PASSWORD = "08124264058kiki?";    // replace with your chosen password


// Form submit
form.addEventListener("submit", function(e) {
    e.preventDefault();
    button.classList.add("loading");

    const name = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = passwordInput.value;

    setTimeout(() => {
        if (name === MY_NAME && email === MY_EMAIL && password === MY_PASSWORD) {
            message.style.color = "lime";
            message.textContent = "Login successful! Redirecting…";

            setTimeout(() => {
                window.location.href = "https://rousseaufrench.netlify.app/"; // your dad's website
            }, 1500);
        } else {
            message.style.color = "red";
            message.textContent = "Invalid credentials!";
            form.classList.add("shake");
            setTimeout(() => form.classList.remove("shake"), 300);
        }

        button.classList.remove("loading");
    }, 1000);
});
// 👁 Show/Hide Password
toggle.addEventListener("click", () => {
    passwordInput.type =
        passwordInput.type === "password" ? "text" : "password";
});

// 🚀 Form submit
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    button.classList.add("loading");

    const email = document.getElementById("email").value;
    const password = passwordInput.value;

});

form.classList.add("shake");
setTimeout(() => form.classList.remove("shake"), 300);

if (email === "kikialuko2008@gmail.com" && password === "08124264058kiki?") {

    document.body.innerHTML = `
        <div class="success">
            <h1>ACCESS GRANTED </h1>
        </div>
    `;
}

const particles = document.querySelector(".particles");

for (let i = 0; i < 40; i++) {
    const span = document.createElement("span");
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = (Math.random() * 5 + 5) + "s";
    particles.appendChild(span);
}

button.addEventListener("click", function(e) {
    const ripple = document.createElement("span");
    ripple.classList.add("ripple");

    ripple.style.left = e.offsetX + "px";
    ripple.style.top = e.offsetY + "px";

    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
});

