
// SNOWFALL EFFECT

const snowContainer = document.getElementById("snow");

for (let i = 0; i < 35; i++) {
    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");
    snowflake.innerHTML = "❄";

    snowflake.style.left = Math.random() * 100 + "%";
    snowflake.style.fontSize = (8 + Math.random() * 13) + "px";
    snowflake.style.animationDuration = (7 + Math.random() * 12) + "s";
    snowflake.style.animationDelay = (Math.random() * 10) + "s";

    snowContainer.appendChild(snowflake);
}


// TEMPERATURE EXPERIMENT

const slider = document.getElementById("temperatureSlider");
const temperatureValue = document.getElementById("temperatureValue");

const statusLabel = document.getElementById("statusLabel");
const simulationTitle = document.getElementById("simulationTitle");
const simulationDescription = document.getElementById("simulationDescription");

const fingers = document.querySelectorAll(".sim-finger");
const palm = document.querySelector(".sim-palm");

const presetButtons = document.querySelectorAll(".temperature-presets button");

function updateExperiment() {

    const temp = Number(slider.value);

    temperatureValue.textContent = temp;

    presetButtons.forEach(button => {
        button.classList.toggle(
            "active",
            Number(button.dataset.temp) === temp
        );
    });

    if (temp <= 5) {

        statusLabel.textContent = "COLD CONDITIONS";
        simulationTitle.textContent = "Increased vasoconstriction";

        simulationDescription.textContent =
            "In cold environments, the body generally narrows blood vessels in the skin to reduce heat loss. Fingers can become colder and less sensitive.";

    } else if (temp <= 15) {

        statusLabel.textContent = "COOL CONDITIONS";
        simulationTitle.textContent = "Blood flow begins adapting";

        simulationDescription.textContent =
            "Your body adjusts blood flow in response to the environment. Your fingers may begin feeling noticeably cooler.";

    } else if (temp <= 28) {

        statusLabel.textContent = "MODERATE CONDITIONS";
        simulationTitle.textContent = "Balanced circulation";

        simulationDescription.textContent =
            "Your blood vessels are not experiencing significant cold-induced narrowing. Your skin generally remains comfortable.";

    } else {

        statusLabel.textContent = "WARM CONDITIONS";
        simulationTitle.textContent = "Heat regulation";

        simulationDescription.textContent =
            "In warm conditions, blood vessels near the skin can widen to help release excess body heat.";
    }

    // Visual colour simulation
    let fingerColor;

    if (temp <= 5) {
        fingerColor = "linear-gradient(90deg,#b8cde8,#d8e6f7)";
    } else if (temp <= 15) {
        fingerColor = "linear-gradient(90deg,#d0b6c9,#e8cbd7)";
    } else if (temp <= 28) {
        fingerColor = "linear-gradient(90deg,#e7b5bd,#f4d1d0)";
    } else {
        fingerColor = "linear-gradient(90deg,#e9a3a0,#f4c0b0)";
    }

    fingers.forEach(finger => {
        finger.style.background = fingerColor;
    });

    palm.style.background = fingerColor;
}


// SLIDER EVENT

slider.addEventListener("input", updateExperiment);


// PRESET BUTTONS

presetButtons.forEach(button => {

    button.addEventListener("click", () => {

        slider.value = button.dataset.temp;

        updateExperiment();

    });

});


// INITIALISE

updateExperiment();


// SIMPLE SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".observation-card, .explanation-item, .fact-card, .skin-illustration"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity .7s ease, transform .7s ease";

    observer.observe(element);

});

const revealStyle = document.createElement("style");

revealStyle.textContent = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;

document.head.appendChild(revealStyle);
