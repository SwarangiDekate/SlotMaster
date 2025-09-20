const msg = document.getElementById("msg");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");

async function sendOtp() {
    const email = document.getElementById("email").value.trim();
    if (!email) return showMessage("Please enter your email");
    try {
        const res = await fetch("/api/send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
        });
        const data = await res.json();
        if (res.ok) {
            showMessage("OTP sent to your email");
            step1.classList.add("hidden");
            step2.classList.remove("hidden");
        } else {
            showMessage(data.error || "Failed to send OTP");
        }
    } catch (err) {
        showMessage("Server error");
    }
}

async function verifyOtp() {
    const email = document.getElementById("email").value.trim();
    const otp = document.getElementById("otp").value.trim();
    if (!otp) return showMessage("Please enter OTP");
    try {
        const res = await fetch("https://developer.vonage.com/verify/overview", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp })
        });
        const data = await res.json();
        if (res.ok && data.token) {
            showMessage("Login successful!");
            // store token if needed
            localStorage.setItem("token", data.token);
            // redirect to teacher dashboard
            // window.location.href = "/dashboard.html";
        } else {
            showMessage(data.error || "Invalid OTP");
        }
    } catch (err) {
        showMessage("Server error");
    }
}

function showMessage(text) {
    msg.textContent = text;
};
// const msg = document.getElementById("msg");
// const step1 = document.getElementById("step1");
// const step2 = document.getElementById("step2");
// const emailInput = document.getElementById("email");
// const otpInput = document.getElementById("otp");

// // Send OTP request
// async function sendOtp() {
//     const email = emailInput.value.trim();
//     if (!email) return showMessage("Please enter your email");

//     try {
//         const res = await fetch("/api/send-otp", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ email })
//         });

//         const data = await res.json();
//         if (res.ok) {
//             showMessage("OTP sent! (Check your email or server console for testing.)");
//             step1.classList.add("hidden");
//             step2.classList.remove("hidden");
//         } else {
//             showMessage(data.error || "Failed to send OTP");
//         }
//     } catch (err) {
//         console.error(err);
//         showMessage("Network or server error");
//     }
// }
// // Verify OTP request
// async function verifyOtp() {
//     const email = emailInput.value.trim();
//     const otp = otpInput.value.trim();
//     if (!otp) return showMessage("Please enter the OTP");

//     try {
//         const res = await fetch("/api/verify-otp", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ email, otp })
//         });
//         body: JSON.stringify({ email, otp })
//     };

//     const data = await res.json();
//     if (res.ok) {
//         showMessage(data.message || "Login successful");
//         // Optionally store token or redirect:
//         // localStorage.setItem("token", data.token);
//         // window.location.href = "/dashboard.html";
//     } else {
//         showMessage(data.error || "Invalid or expired OTP");
//     }
// }catch (err) {
//     console.error(err);
//     showMessage("Network or server error");
// }

// // Helper to update status text
// function showMessage(text) {
//     msg.textContent = text;
// }

// If you prefer event listeners instead of inline onclicks:
// document.getElementById("sendBtn").addEventListener("click", sendOtp);
// document.getElementById("verifyBtn").addEventListener("click", verifyOtp)
document.getElementById('loginForm').addEventListener('submit', function (event) {
    event.preventDefault();
    // Add your login logic here, such as AJAX request to server
});
<script src="https://www.google.com/recaptcha/api.js?render= 6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"></script>
// Trigger after 1 minute (600ms)
setTimeout(() => {
    grecaptcha.ready(function () {
        grecaptcha.execute('YOUR_SITE_KEY', { action: 'submit' }).then(function (token) {
            console.log("Token generated:", token);
            // You can send this token to your server for verification
        });
    });
}, 100);
