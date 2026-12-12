
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const chooseButtons = document.querySelectorAll(".choose-btn");
const message = document.getElementById("message");

// Change between monthly and yearly prices
function setPeriod(period) {

    prices.forEach(price => {
        price.textContent = price.dataset[period];
    });

    units.forEach(unit => {
        unit.textContent =
            period === "monthly" ? "per month" : "per year";
    });

    monthlyButton.classList.toggle("active", period === "monthly");
    yearlyButton.classList.toggle("active", period === "yearly");

    monthlyButton.setAttribute(
        "aria-pressed", String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed", String(period === "yearly")
    );
}

monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// Give feedback when a plan is selected
chooseButtons.forEach(button => {
    button.addEventListener("click", function() {
        message.textContent =
            "You selected the " + button.dataset.plan + " plan. Thank you!";
    });
});
