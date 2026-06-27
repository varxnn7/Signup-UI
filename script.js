const password =
document.getElementById("password");

const confirmPassword =
document.getElementById("confirmPassword");

const togglePassword =
document.getElementById("togglePassword");

const toggleConfirmPassword =
document.getElementById("toggleConfirmPassword");

togglePassword.addEventListener("click", () =>
{
    if(password.type === "password")
    {
        password.type = "text";
        togglePassword.innerText = "Hide";
    }
    else
    {
        password.type = "password";
        togglePassword.innerText = "Show";
    }
});

toggleConfirmPassword.addEventListener("click", () =>
{
    if(confirmPassword.type === "password")
    {
        confirmPassword.type = "text";
        toggleConfirmPassword.innerText = "Hide";
    }
    else
    {
        confirmPassword.type = "password";
        toggleConfirmPassword.innerText = "Show";
    }
});

document
.getElementById("signupForm")
.addEventListener("submit", (e) =>
{
    e.preventDefault();

    if(password.value !== confirmPassword.value)
    {
        alert("Passwords do not match.");
        return;
    }

    alert("Account created successfully!");
});