document.addEventListener("DOMContentLoaded", () => {
    // Getting the Elements first
    // Getting the Button
    const calculateBtn = document.getElementById("calculateBtn");
    // Getting Input fields
    const amountInput = document.getElementById("amount");
    const intrestInput = document.getElementById("interest");
    const yearsInput = document.getElementById("years");
    // Getting output fields
    const monthlyPaymentOutput = document.getElementById("monthly");
    const totalPaymentOutput = document.getElementById("total");
    const totalIntrestOutput = document.getElementById("total-interest");

    // Function to Calculate the Loan Details
    function calculateLoan () {
        const principal = parseFloat(amountInput.value);
        const intrest = parseFloat(intrestInput.value) /100 /12;
        const years = parseFloat(yearsInput.value) * 12;
        if (isNaN(principal) || isNaN(intrest) || isNaN(years)) {
            alert("All fields are mandatory");
            return;
        }
        // Calculate the Monthly payment using the formula
        const x = Math.pow(1 + intrest, years);
        const monthly = (principal * x * intrest) / (x - 1);
        if (isFinite(monthly)) {
            // Calculate total payments and intrest
            const totalPayment = monthly * years;
            const totalIntrest = totalPayment - principal;
            // Display the results
            monthlyPaymentOutput.textContent = "₹ " + monthly;
            totalPaymentOutput.textContent = "₹ " + totalPayment;
            totalIntrestOutput.textContent = "₹ " + totalIntrest;
            animateValue(monthlyPaymentOutput, 0, monthly, 1000);
            animateValue(totalPaymentOutput, 0, totalPayment, 1000);
            animateValue(totalIntrestOutput, 0, totalIntrest, 1000);
        }
    }

    // Animation
    function animateValue (element, start, end, duration) {
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = start + (end-start) * progress;
            element.textContent = "₹" + current.toFixed(2);
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        requestAnimationFrame(update);
    }

    // Bind the event to the Calculate Loan button
    calculateBtn.addEventListener("click", calculateLoan);
});


