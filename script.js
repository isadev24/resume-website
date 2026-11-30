// A1: Connect JavaScript and test it in the Console.
console.log("JavaScript is connected!");

// A2: Variables - the portfolio name, a number, and a skills array.
// Replace "Name" with your actual name before submitting.
const portfolioOwner = "Name";
let classProjectCount = 4;
const mySkills = ["HTML5", "CSS Layout", "Basic programming"];
console.log("Portfolio owner:", portfolioOwner);
console.log("Class projects:", classProjectCount);
console.log("Skills:", mySkills);

// A3: Function with a parameter and a returned message.
function learningMessage(topic) {
    return `I'm practicing ${topic} on my portfolio.`;
}
console.log(learningMessage("HTML"));
console.log(learningMessage("JavaScript"));

// A4: Find three actual elements shared by my portfolio pages.
const pageHeader = document.querySelector("header");
const pageNavigation = document.querySelector("nav");
const pageFooter = document.querySelector("footer");
console.log("Header found:", pageHeader);
console.log("Navigation found:", pageNavigation);
console.log("Footer found:", pageFooter);

// A5: My first click event - clicking the footer logs a message.
pageFooter.addEventListener("click", function () {
    console.log("You clicked my portfolio footer!");
});

// B1: Time-based portfolio greeting with an extra late-night range.
function greetingForHour(hour) {
    if (hour < 5) {
        return "Still up late";
    } else if (hour < 12) {
        return "Good morning";
    } else if (hour < 17) {
        return "Good afternoon";
    } else if (hour < 21) {
        return "Good evening";
    } else {
        return "Enjoy your late-night visit";
    }
}

// B2: Dark mode button - switch the body's class and the button's label.
const themeSwitch = document.querySelector("#theme-switch");
if (themeSwitch) {
    themeSwitch.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        if (document.body.classList.contains("dark")) {
            themeSwitch.textContent = "Light mode";
        } else {
            themeSwitch.textContent = "Dark mode";
        }
    });
}

// B3: Clickable project cards reveal details from data-details attributes.
const portfolioCards = document.querySelectorAll(".project-container .project");
portfolioCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const wasClosed = !card.classList.contains("active");

        // C4: One card at a time - close all cards before opening a new one.
        portfolioCards.forEach(function (otherCard) {
            otherCard.classList.remove("active");
            const otherButton = otherCard.querySelector(".project-more");
            otherButton.textContent = "Show details";
            otherButton.setAttribute("aria-expanded", "false");
        });

        if (wasClosed) {
            card.querySelector(".project-details").textContent = card.dataset.details;
            card.classList.add("active");
            const moreButton = card.querySelector(".project-more");
            moreButton.textContent = "Hide details";
            moreButton.setAttribute("aria-expanded", "true");
        }
    });
});

// B4: Let visitors add their own practice goals, using a click or Enter.
const goalTextInput = document.querySelector("#goal-text");
const addGoalButton = document.querySelector("#add-goal");
const visitorGoalList = document.querySelector("#visitor-goals");
const goalFeedback = document.querySelector("#goal-feedback");

function addPracticeGoal() {
    const goal = goalTextInput.value.trim();
    if (goal === "") {
        goalFeedback.textContent = "Type a goal before adding it.";
        return;
    }

    // C3: No duplicates - compare goal names without capital letters.
    let alreadyAdded = false;
    visitorGoalList.querySelectorAll("li").forEach(function (item) {
        if (item.dataset.goal === goal.toLowerCase()) {
            alreadyAdded = true;
        }
    });
    if (alreadyAdded) {
        goalFeedback.textContent = "That goal is already on the list.";
        return;
    }

    const newGoal = document.createElement("li");
    newGoal.dataset.goal = goal.toLowerCase();
    const goalName = document.createElement("span");
    goalName.textContent = goal;
    const removeGoalButton = document.createElement("button");
    removeGoalButton.type = "button";
    removeGoalButton.textContent = "Remove";
    removeGoalButton.addEventListener("click", function () {
        newGoal.remove();
    });
    newGoal.appendChild(goalName);
    newGoal.appendChild(removeGoalButton);
    visitorGoalList.appendChild(newGoal);
    goalTextInput.value = "";
    goalFeedback.textContent = "Goal added.";
}

if (goalTextInput && addGoalButton) {
    addGoalButton.addEventListener("click", addPracticeGoal);
    goalTextInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            addPracticeGoal();
        }
    });
}

// B5: Live message character counter with a warning near the actual maxlength.
const visitorMessage = document.querySelector("#message");
const messageCounter = document.querySelector("#message-counter");
function updateMessageCounter() {
    const limit = visitorMessage.maxLength;
    const length = visitorMessage.value.length;
    messageCounter.textContent = `${length} / ${limit} characters`;
    if (length >= limit - 50) {
        messageCounter.classList.add("warning");
    } else {
        messageCounter.classList.remove("warning");
    }
}
if (visitorMessage && messageCounter) {
    visitorMessage.addEventListener("input", updateMessageCounter);
    updateMessageCounter();
}

// B6: Valid contact form submission shows thanks, then resets fields and counter.
const portfolioContactForm = document.querySelector("#visitor-contact-form");
const contactFeedback = document.querySelector("#contact-feedback");
if (portfolioContactForm) {
    portfolioContactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const visitorName = document.querySelector("#fullname").value.trim();
        const reasonChoice = document.querySelector("#reason");
        const selectedReason = reasonChoice.options[reasonChoice.selectedIndex].textContent;
        contactFeedback.textContent = `Thanks, ${visitorName}! Your ${selectedReason.toLowerCase()} form is complete. This demo does not send messages.`;
        contactFeedback.classList.add("success");
        portfolioContactForm.reset();
        updateMessageCounter();
    });
}

// C1: Back-to-top button appears after scrolling and returns to the top.
const backToTopButton = document.querySelector("#back-to-top");
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});
backToTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
