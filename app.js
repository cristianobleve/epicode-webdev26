var USER_NAME_KEY = "studyPlannerName";
var USER_EMAIL_KEY = "studyPlannerEmail";

var tasks = [
  { title: "Review semantic HTML tags", subject: "HTML", date: "", done: false, hidden: false },
  { title: "Practice with Flexbox", subject: "CSS", date: "", done: false, hidden: false },
  { title: "Review JavaScript events", subject: "JavaScript", date: "", done: false, hidden: false }
];

var resources = [];
var resourcesLoaded = false;

function updateTaskSummary() {
  var pending = 0;
  var completed = 0;
  var total = 0;

  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].hidden === false) {
      total++;
      if (tasks[i].done) {
        completed++;
      } else {
        pending++;
      }
    }
  }

  var pendingCount = document.getElementById("pending-count");
  var completedCount = document.getElementById("completed-count");
  var totalCount = document.getElementById("total-count");

  if (pendingCount) {
    pendingCount.textContent = pending;
  }
  if (completedCount) {
    completedCount.textContent = completed;
  }
  if (totalCount) {
    totalCount.textContent = total;
  }
}

function createTaskElement(task, allowDelete) {
  var row = document.createElement("li");
  row.className = "task-row";

  if (task.done) {
    row.className = "task-row is-complete";
  }

  var details = document.createElement("div");
  details.className = "task-details";

  var title = document.createElement("strong");
  title.textContent = task.title;

  var dateText = "No date set";
  if (task.date !== "") {
    dateText = task.date;
  }

  var meta = document.createElement("p");
  meta.className = "task-meta";
  meta.textContent = task.subject + " - " + dateText;
  details.appendChild(title);
  details.appendChild(meta);
  row.appendChild(details);

  var actions = document.createElement("div");
  actions.className = "task-actions";

  var completeButton = document.createElement("button");
  completeButton.type = "button";
  completeButton.textContent = task.done ? "Mark as pending" : "Complete";
  completeButton.addEventListener("click", function () {
    task.done = !task.done;
    updateTaskSummary();
    renderDashboard();
    renderPlan();
  });
  actions.appendChild(completeButton);

  if (allowDelete) {
    var deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      task.hidden = true;
      updateTaskSummary();
      renderPlan();
    });
    actions.appendChild(deleteButton);
  }

  row.appendChild(actions);
  return row;
}

function renderTaskList(list, allowDelete, filter) {
  list.textContent = "";
  var shownTasks = 0;

  for (var i = 0; i < tasks.length; i++) {
    var task = tasks[i];

    if (task.hidden) {
      continue;
    }
    if (filter === "pending" && task.done) {
      continue;
    }
    if (filter === "complete" && task.done === false) {
      continue;
    }

    list.appendChild(createTaskElement(task, allowDelete));
    shownTasks++;
  }

  if (shownTasks === 0) {
    var empty = document.createElement("li");
    empty.className = "task-row";
    empty.textContent = "No tasks in this section.";
    list.appendChild(empty);
  }
}

function renderDashboard() {
  updateTaskSummary();
  var list = document.getElementById("task-preview");

  if (list) {
    renderTaskList(list, false, "all");
  }
}

function renderPlan() {
  var list = document.getElementById("task-list");

  if (list) {
    var filter = document.getElementById("task-filter").value;
    renderTaskList(list, true, filter);
  }
}

function setupPageAccess() {
  var pageContent = document.getElementById("page-content");
  var accessMessage = document.getElementById("access-message");

  if (pageContent === null || accessMessage === null) {
    return true;
  }

  var savedName = localStorage.getItem(USER_NAME_KEY);
  var savedEmail = localStorage.getItem(USER_EMAIL_KEY);
  var account = document.getElementById("account");
  var logoutButton = document.getElementById("logout-button");

  if (savedName === null || savedEmail === null) {
    pageContent.classList.toggle("hidden");
    accessMessage.classList.toggle("hidden");
    account.classList.toggle("hidden");
    return false;
  }

  document.getElementById("current-user-name").textContent = savedName;
  logoutButton.addEventListener("click", function () {
    localStorage.removeItem(USER_NAME_KEY);
    localStorage.removeItem(USER_EMAIL_KEY);
    pageContent.classList.toggle("hidden");
    accessMessage.classList.toggle("hidden");
    account.classList.toggle("hidden");
  });

  return true;
}

var pageIsLoggedIn = setupPageAccess();

var taskForm = document.getElementById("task-form");
if (taskForm && pageIsLoggedIn) {
  taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var task = {
      title: document.getElementById("task-title").value,
      subject: document.getElementById("task-subject").value,
      date: document.getElementById("task-date").value,
      done: false,
      hidden: false
    };

    tasks[tasks.length] = task;
    taskForm.reset();
    document.getElementById("task-message").textContent = "Task added to your plan.";
    renderPlan();
  });

  document.getElementById("task-filter").addEventListener("change", renderPlan);
  renderPlan();
}

var dashboardList = document.getElementById("task-preview");
if (dashboardList && pageIsLoggedIn) {
  renderDashboard();
}

var loginForm = document.getElementById("login-form");
if (loginForm) {
  var signedInPanel = document.getElementById("signed-in-panel");
  var loginMessage = document.getElementById("signed-in-message");
  var savedName = localStorage.getItem(USER_NAME_KEY);
  var savedEmail = localStorage.getItem(USER_EMAIL_KEY);

  if (savedName !== null && savedEmail !== null) {
    loginMessage.textContent = "You are signed in as " + savedName + " (" + savedEmail + ").";
    loginForm.classList.toggle("hidden");
    signedInPanel.classList.toggle("hidden");
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("login-name").value;
    var email = document.getElementById("login-email").value;

    localStorage.setItem(USER_NAME_KEY, name);
    localStorage.setItem(USER_EMAIL_KEY, email);
    console.log("Name:", name);
    console.log("Email:", email);
    loginMessage.textContent = "You are signed in as " + name + " (" + email + ").";
    loginForm.classList.toggle("hidden");
    signedInPanel.classList.toggle("hidden");
  });

  document.getElementById("login-logout").addEventListener("click", function () {
    localStorage.removeItem(USER_NAME_KEY);
    localStorage.removeItem(USER_EMAIL_KEY);
    loginMessage.textContent = "";
    document.getElementById("login-name").value = "";
    document.getElementById("login-email").value = "";
    loginForm.classList.toggle("hidden");
    signedInPanel.classList.toggle("hidden");
  });
}

var profileForm = document.getElementById("profile-form");
if (profileForm && pageIsLoggedIn) {
  var profileNameInput = document.getElementById("profile-name");
  var profileEmailInput = document.getElementById("profile-email");
  var storedName = localStorage.getItem(USER_NAME_KEY);
  var storedEmail = localStorage.getItem(USER_EMAIL_KEY);

  if (storedName !== null && storedEmail !== null) {
    profileNameInput.value = storedName;
    profileEmailInput.value = storedEmail;
    document.getElementById("profile-name-display").textContent = storedName;
    document.getElementById("profile-email-display").textContent = storedEmail;
  }

  profileForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = profileNameInput.value;
    var email = profileEmailInput.value;

    localStorage.setItem(USER_NAME_KEY, name);
    localStorage.setItem(USER_EMAIL_KEY, email);
    document.getElementById("profile-name-display").textContent = name;
    document.getElementById("profile-email-display").textContent = email;
    document.getElementById("current-user-name").textContent = name;
    document.getElementById("profile-message").textContent = "Profile updated.";
    console.log("Name:", name);
    console.log("Email:", email);
  });
}

function renderResources() {
  var list = document.getElementById("resource-list");
  var state = document.getElementById("resource-state");
  var query = document.getElementById("resource-search").value.toLowerCase();
  var shownResources = 0;

  if (resourcesLoaded === false) {
    return;
  }

  list.textContent = "";

  for (var i = 0; i < resources.length; i++) {
    var resource = resources[i];
    var contentText = resource.title + " " + resource.body;

    if (contentText.toLowerCase().includes(query)) {
      var row = document.createElement("li");
      row.className = "resource-row";

      var title = document.createElement("h2");
      title.textContent = resource.title;

      var description = document.createElement("p");
      description.textContent = resource.body;

      row.appendChild(title);
      row.appendChild(description);
      list.appendChild(row);
      shownResources++;
    }
  }

  if (shownResources === 0) {
    state.textContent = "No resources match your search.";
  } else {
    state.textContent = shownResources + " resources shown.";
  }
}

async function loadResources() {
  var state = document.getElementById("resource-state");
  var list = document.getElementById("resource-list");
  resourcesLoaded = false;
  list.textContent = "";
  state.textContent = "Loading resources...";

  try {
    var response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");

    if (response.status !== 200) {
      state.textContent = "The request failed. Please try again.";
      return;
    }

    resources = await response.json();
    resourcesLoaded = true;
    renderResources();
  } catch (error) {
    console.log(error);
    state.textContent = "Could not load resources. Check your connection and try again.";
  }
}

var resourceList = document.getElementById("resource-list");
if (resourceList && pageIsLoggedIn) {
  document.getElementById("resource-search").addEventListener("input", renderResources);
  document.getElementById("reload-resources").addEventListener("click", loadResources);
  loadResources();
}
