
// =====================================
// NIGHTFALL DASHBOARD
// Main JavaScript
// =====================================

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

const pageTitle = document.getElementById("pageTitle");
const breadcrumb = document.getElementById("breadcrumb");

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");

const toast = document.getElementById("toast");

// =====================================
// 1. NOTIFICATION MESSAGE
// =====================================

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// =====================================
// 2. PAGE NAVIGATION
// =====================================

const pageNames = {
    overview: "Dashboard Overview",
    analytics: "Analytics",
    tasks: "My Tasks",
    activity: "Recent Activity",
    settings: "Settings"
};

function openPage(pageName) {

    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (!selectedPage) return;

    selectedPage.classList.add("active-page");

    const activeLink = document.querySelector(
        `.nav-link[data-page="${pageName}"]`
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }

    pageTitle.textContent = pageNames[pageName];
    breadcrumb.textContent = pageName.toUpperCase();

    sidebar.classList.remove("open");

    if (pageName === "activity") {
        renderActivities();
    }
}

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        openPage(link.dataset.page);

    });

});

// Buttons that navigate to other pages

document.querySelectorAll("[data-goto]").forEach(button => {

    button.addEventListener("click", () => {

        openPage(button.dataset.goto);

    });

});

// =====================================
// 3. MOBILE SIDEBAR
// =====================================

menuToggle.addEventListener("click", () => {

    sidebar.classList.toggle("open");

});

// Close sidebar when clicking outside it

document.addEventListener("click", event => {

    if (
        window.innerWidth <= 750 &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        sidebar.classList.remove("open");
    }

});

// =====================================
// 4. TASK MANAGEMENT
// =====================================

let tasks = [
    {
        id: 1,
        title: "Complete dashboard design",
        priority: "high",
        completed: false
    },
    {
        id: 2,
        title: "Review monthly performance",
        priority: "medium",
        completed: false
    },
    {
        id: 3,
        title: "Prepare project documentation",
        priority: "low",
        completed: false
    }
];

const taskForm = document.getElementById("taskForm");
const newTaskInput = document.getElementById("newTask");
const taskPriority = document.getElementById("taskPriority");

const fullTaskList = document.getElementById("fullTaskList");
const taskPreview = document.getElementById("taskPreview");

const pendingCount = document.getElementById("pendingCount");

function renderTasks() {

    // Update full task page

    if (tasks.length === 0) {

        fullTaskList.innerHTML =
            '<p class="empty-message">No tasks available. Add your first task!</p>';

    } else {

        fullTaskList.innerHTML = tasks.map(task => `

            <label class="task-row ${task.completed ? "completed" : ""}">

                <input
                    type="checkbox"
                    data-task-id="${task.id}"
                    ${task.completed ? "checked" : ""}
                >

                <span>${escapeHTML(task.title)}</span>

                <span class="priority ${task.priority}">
                    ${task.priority}
                </span>

            </label>

        `).join("");

    }

    // Update overview preview

    taskPreview.innerHTML = tasks.length
        ? tasks.slice(0, 4).map(task => `

            <label class="task-row ${task.completed ? "completed" : ""}">

                <input
                    type="checkbox"
                    data-task-id="${task.id}"
                    ${task.completed ? "checked" : ""}
                >

                <span>${escapeHTML(task.title)}</span>

                <span class="priority ${task.priority}">
                    ${task.priority}
                </span>

            </label>

        `).join("")
        : '<p class="empty-message">No tasks available.</p>';

    // Update pending counter

    const pending = tasks.filter(task => !task.completed).length;

    pendingCount.textContent = pending;

}

// Prevent HTML injection in task names

function escapeHTML(value) {

    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}

// Add new task

taskForm.addEventListener("submit", event => {

    event.preventDefault();

    const title = newTaskInput.value.trim();

    if (!title) return;

    const task = {

        id: Date.now(),

        title: title,

        priority: taskPriority.value,

        completed: false

    };

    tasks.unshift(task);

    renderTasks();

    newTaskInput.value = "";

    showToast("New task added successfully!");

});

// Complete or uncomplete tasks

document.addEventListener("change", event => {

    if (event.target.matches("[data-task-id]")) {

        const taskId = Number(event.target.dataset.taskId);

        const task = tasks.find(item => item.id === taskId);

        if (task) {

            task.completed = event.target.checked;

            renderTasks();

            showToast(
                task.completed
                    ? "Task completed!"
                    : "Task marked as pending."
            );

        }

    }

});

// =====================================
// 5. ACTIVITY MANAGEMENT
// =====================================

const activityList = document.getElementById("activityList");
const allActivities = document.getElementById("allActivities");

function renderActivities() {

    allActivities.innerHTML = activityList.innerHTML;

}

// =====================================
// 6. SEARCH FUNCTIONALITY
// =====================================

const searchInput = document.getElementById("searchInput");

function performSearch() {

    const query = searchInput.value.toLowerCase().trim();

    document.querySelectorAll(".task-row").forEach(row => {

        const matches = row.textContent.toLowerCase().includes(query);

        row.style.display = matches ? "flex" : "none";

    });

    document.querySelectorAll(".activity-item").forEach(item => {

        const matches = item.textContent.toLowerCase().includes(query);

        item.style.display = matches ? "flex" : "none";

    });

}

searchInput.addEventListener("input", performSearch);

// CTRL + K to focus search

document.addEventListener("keydown", event => {

    if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
    ) {

        event.preventDefault();

        searchInput.focus();

    }

});

// =====================================
// 7. NOTIFICATIONS
// =====================================

document.getElementById("notificationBtn").addEventListener("click", () => {

    showToast("You are all caught up! No new notifications.");

});

// =====================================
// 8. CHART PERIOD
// =====================================

document.getElementById("chartPeriod").addEventListener("change", event => {

    if (event.target.value === "month") {

        document.querySelector(".chart-summary h2").textContent = "$8,420";

        document.querySelector(".chart-panel .panel-heading p")
            .textContent = "Revenue performance this month";

        showToast("Monthly report selected.");

    } else {

        document.querySelector(".chart-summary h2").textContent = "$24,580";

        document.querySelector(".chart-panel .panel-heading p")
            .textContent = "Revenue performance throughout the year";

        showToast("Yearly report selected.");

    }

});

// =====================================
// 9. EXPORT REPORT
// =====================================

document.getElementById("exportBtn").addEventListener("click", () => {

    const pending = tasks.filter(task => !task.completed).length;

    const completed = tasks.filter(task => task.completed).length;

    const report = [
        "NIGHTFALL DASHBOARD REPORT",
        "==========================",
        "",
        "Total Revenue: $48,294",
        "Total Users: 12,840",
        "Active Projects: 284",
        "",
        "TASK SUMMARY",
        "Total Tasks: " + tasks.length,
        "Completed Tasks: " + completed,
        "Pending Tasks: " + pending,
        "",
        "TASK DETAILS",
        ...tasks.map(task =>
            `${task.title} | ${task.priority} | ${
                task.completed ? "Completed" : "Pending"
            }`
        )
    ].join("\n");

    const file = new Blob([report], {
        type: "text/plain"
    });

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = "nightfall-dashboard-report.txt";

    link.click();

    URL.revokeObjectURL(url);

    showToast("Report exported successfully!");

});

// =====================================
// 10. SETTINGS
// =====================================

document.getElementById("saveSettings").addEventListener("click", () => {

    const name = document.getElementById("displayName").value.trim();

    if (!name) {

        showToast("Please enter a display name.");

        return;

    }

    document.querySelector(".profile strong").textContent = name;

    showToast("Settings updated successfully!");

});

// =====================================
// 11. INITIALIZE DASHBOARD
// =====================================

renderTasks();

renderActivities();

console.log("NIGHTFALL Dashboard initialized successfully.");
