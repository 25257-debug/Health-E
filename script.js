// ==================== RECIPE FILTER ====================
function filterRecipes(category, btn) {
    let buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");

    let sections = document.querySelectorAll(".recipe-section");
    sections.forEach(sec => {
        if (category === "all" || sec.getAttribute("data-category") === category) {
            sec.style.display = "block";
        } else {
            sec.style.display = "none";
        }
    });
}

// ==================== 4-MEAL CALORIE CALCULATOR ====================
function calculateCalories() {
    let b = Number(document.getElementById("breakfast").value) || 0;
    let l = Number(document.getElementById("lunch").value) || 0;
    let d = Number(document.getElementById("dinner").value) || 0;
    let s = Number(document.getElementById("snacks").value) || 0;

    let total = b + l + d + s;

    let resultBox = document.getElementById("calc-result-box");
    let resultEl = document.getElementById("calc-result");
    let statusEl = document.getElementById("calc-status");
    let tipsEl = document.getElementById("calc-tips");

    resultBox.style.display = "block";
    resultBox.className = "calc-feedback";
    resultEl.innerText = "Total Daily Calories: " + total + " kcal";

    let tips = [];

    if (total === 0) {
        resultBox.classList.add("status-low");
        statusEl.style.color = "#b45309";
        statusEl.innerText = "Please enter your meal or snack calories above to see your daily breakdown.";
        tipsEl.innerHTML = "";
        return;
    }

    if (total < 1800) {
        resultBox.classList.add("status-low");
        statusEl.style.color = "#b45309";
        statusEl.innerText = "Below Typical Teen Range (1,800 – 2,600 kcal/day): You may need more fuel for school and daily energy.";
        tips.push("Try adding a nutrient-dense snack like Greek yoghurt with berries, a handful of nuts, or wholegrain toast with peanut butter.");
    } else if (total <= 2600) {
        resultBox.classList.add("status-balanced");
        statusEl.style.color = "#047857";
        statusEl.innerText = "Right on Track! Your intake sits within the typical daily energy range for teenagers (1,800 – 2,600 kcal/day).";
        tips.push("Great balance! Keep aiming for a mix of protein, wholegrain carbs, and healthy fats across your meals.");
    } else {
        resultBox.classList.add("status-high");
        statusEl.style.color = "#c2410c";
        statusEl.innerText = "Higher Energy Intake (Above 2,600 kcal/day): Ideal if you do lots of sport or intense physical activity.";
        tips.push("If you aren't doing heavy sport today, check if sugary drinks or processed snacks added extra energy without keeping you full.");
    }

    if (b === 0) {
        tips.push("Breakfast check: You logged 0 kcal for breakfast—starting the day with oats, eggs, or a smoothie helps boost focus at school.");
    }
    if (s > 600) {
        tips.push("Snack check: Your snacks make up a large portion of your day—swapping chips or sweets for fruit, popcorn, or hummus adds more fibre and protein.");
    }
    if (b > 0 && l > 0 && d > 0) {
        tips.push("Meal spread: Eating three regular meals helps keep your blood sugar and energy steady all day.");
    }

    let tipHTML = "<strong>Nutrition Tips for You:</strong><ul>";
    for (let i = 0; i < tips.length; i++) {
        tipHTML += "<li>" + tips[i] + "</li>";
    }
    tipHTML += "</ul>";
    tipsEl.innerHTML = tipHTML;
}

// ==================== WEEKLY MEAL PLANNER ====================
const mealOptions = {
    breakfast: [
        { name: "-- Choose Breakfast --", kcal: 0, protein: 0 },
        { name: "Berry & Banana Smoothie (340 kcal)", kcal: 340, protein: 18 },
        { name: "Avocado & Egg Toast (420 kcal)", kcal: 420, protein: 19 },
        { name: "PB & Banana Overnight Oats (390 kcal)", kcal: 390, protein: 14 },
        { name: "Banana Oat Pancakes (365 kcal)", kcal: 365, protein: 18 },
        { name: "Greek Yoghurt Parfait (310 kcal)", kcal: 310, protein: 19 }
    ],
    lunch: [
        { name: "-- Choose Lunch --", kcal: 0, protein: 0 },
        { name: "Chicken & Veggie Rice Bowl (485 kcal)", kcal: 485, protein: 38 },
        { name: "Crispy Halloumi Wrap (445 kcal)", kcal: 445, protein: 20 },
        { name: "Tuna & Sweetcorn Pasta (410 kcal)", kcal: 410, protein: 27 },
        { name: "Black Bean Quesadilla (415 kcal)", kcal: 415, protein: 19 }
    ],
    dinner: [
        { name: "-- Choose Dinner --", kcal: 0, protein: 0 },
        { name: "Teriyaki Salmon Bowl (510 kcal)", kcal: 510, protein: 34 },
        { name: "Chicken & Veggie Fajitas (460 kcal)", kcal: 460, protein: 36 },
        { name: "Beef Spaghetti Bolognese (520 kcal)", kcal: 520, protein: 33 }
    ]
};

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function initPlanner() {
    let tbody = document.getElementById("planner-body");
    if (!tbody) return;
    tbody.innerHTML = "";

    daysOfWeek.forEach((day, dIdx) => {
        let tr = document.createElement("tr");
        let bOpts = mealOptions.breakfast.map((m, i) => `<option value="${i}">${m.name}</option>`).join("");
        let lOpts = mealOptions.lunch.map((m, i) => `<option value="${i}">${m.name}</option>`).join("");
        let dOpts = mealOptions.dinner.map((m, i) => `<option value="${i}">${m.name}</option>`).join("");

        tr.innerHTML = `
            <td><strong>${day}</strong></td>
            <td><select id="b-${dIdx}" onchange="updateDayTotal(${dIdx})">${bOpts}</select></td>
            <td><select id="l-${dIdx}" onchange="updateDayTotal(${dIdx})">${lOpts}</select></td>
            <td><select id="d-${dIdx}" onchange="updateDayTotal(${dIdx})">${dOpts}</select></td>
            <td id="tot-${dIdx}"><strong>0 kcal</strong><br><small>0g protein</small></td>
        `;
        tbody.appendChild(tr);
    });
}

function updateDayTotal(dIdx) {
    let b = mealOptions.breakfast[document.getElementById(`b-${dIdx}`).value];
    let l = mealOptions.lunch[document.getElementById(`l-${dIdx}`).value];
    let d = mealOptions.dinner[document.getElementById(`d-${dIdx}`).value];

    let kcal = b.kcal + l.kcal + d.kcal;
    let protein = b.protein + l.protein + d.protein;

    document.getElementById(`tot-${dIdx}`).innerHTML = `<strong>${kcal} kcal</strong><br><small>${protein}g protein</small>`;
}

function autoFillPlanner() {
    daysOfWeek.forEach((_, dIdx) => {
        document.getElementById(`b-${dIdx}`).value = (dIdx % 5) + 1;
        document.getElementById(`l-${dIdx}`).value = (dIdx % 4) + 1;
        document.getElementById(`d-${dIdx}`).value = (dIdx % 3) + 1;
        updateDayTotal(dIdx);
    });
}

function clearPlanner() {
    daysOfWeek.forEach((_, dIdx) => {
        document.getElementById(`b-${dIdx}`).value = 0;
        document.getElementById(`l-${dIdx}`).value = 0;
        document.getElementById(`d-${dIdx}`).value = 0;
        updateDayTotal(dIdx);
    });
}

// ==================== HYDRATION TRACKER ====================
let cupsFilled = 0;

function initWaterTracker() {
    let grid = document.getElementById("cups-grid");
    if (!grid) return;
    grid.innerHTML = "";
    for (let i = 1; i <= 8; i++) {
        let btn = document.createElement("button");
        btn.className = "water-cup";
        btn.id = `cup-${i}`;
        btn.innerHTML = `Cup ${i}<br><small>250mL</small>`;
        btn.onclick = () => toggleCup(i);
        grid.appendChild(btn);
    }
}

function toggleCup(num) {
    cupsFilled = (cupsFilled === num) ? num - 1 : num;
    for (let i = 1; i <= 8; i++) {
        let cup = document.getElementById(`cup-${i}`);
        if (i <= cupsFilled) {
            cup.classList.add("filled");
        } else {
            cup.classList.remove("filled");
        }
    }
    let ml = cupsFilled * 250;
    let msg = `${cupsFilled} of 8 cups logged today (${ml} mL)`;
    if (cupsFilled === 8) msg += " — Awesome job! Daily hydration goal reached!";
    document.getElementById("water-status").innerText = msg;
}

function resetWater() {
    cupsFilled = 0;
    for (let i = 1; i <= 8; i++) {
        let cup = document.getElementById(`cup-${i}`);
        if (cup) cup.classList.remove("filled");
    }
    let status = document.getElementById("water-status");
    if (status) status.innerText = "0 of 8 cups logged today (0 mL) — Click a cup to start tracking!";
}

// ==================== EDITABLE SITE & STUDENT NAME SYNC ====================
function syncSiteName() {
    let titleEl = document.getElementById("site-title");
    let footerNameEl = document.getElementById("footer-site-name");
    let newName = titleEl.innerText.trim() || "Eat Healthy";

    if (footerNameEl) {
        footerNameEl.innerText = newName;
    }

    let pageSuffix = document.title.split("|")[1] || " Recipes & Meal Prep";
    document.title = newName + " |" + pageSuffix;
    localStorage.setItem("customSiteName", newName);
}

function saveStudentName() {
    let nameEl = document.getElementById("student-name");
    if (nameEl) {
        localStorage.setItem("customStudentName", nameEl.innerText.trim());
    }
}

window.addEventListener("DOMContentLoaded", function () {
    let savedName = localStorage.getItem("customSiteName");
    if (savedName) {
        let titleEl = document.getElementById("site-title");
        let footerNameEl = document.getElementById("footer-site-name");
        if (titleEl) titleEl.innerText = savedName;
        if (footerNameEl) footerNameEl.innerText = savedName;
        let pageSuffix = document.title.split("|")[1] || " Recipes & Meal Prep";
        document.title = savedName + " |" + pageSuffix;
    }

    let savedStudent = localStorage.getItem("customStudentName");
    if (savedStudent) {
        let nameEl = document.getElementById("student-name");
        if (nameEl) nameEl.innerText = savedStudent;
    }

    initPlanner();
    initWaterTracker();
});
