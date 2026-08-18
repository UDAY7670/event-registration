const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const eventName = document.getElementById("event").value;

    successMessage.textContent =
        `Thank you, ${name}! You have successfully registered for the event.`;

    console.log("Registration Details: - script.js:14");
    console.log("Name: - script.js:15", name);
    console.log("Email: - script.js:16", email);
    console.log("Event: - script.js:17", eventName);

    form.reset();
});