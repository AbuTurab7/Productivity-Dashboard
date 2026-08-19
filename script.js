// <---SELECTORS--->
// ---Authentication---
const registerHereBtn = document.querySelector("#register-here");
const loginHereBtn = document.querySelector("#login-here");
const registrationPage = document.querySelector(".registration");
const loginPage = document.querySelector(".login");
const registrationForm = document.querySelector("#registration-form");
const loginForm = document.querySelector("#login-form");
const logOutBtn = document.querySelector(".logout");

// ---UI---
// --Aside--
const navMenu = document.querySelector(".nav-menu");
const modeSelect = document.querySelector("#mode-select");

// --Dashboard--
const mainApp = document.querySelector(".main-app");
const cards = document.querySelector(".cards");
const cardCloseBtn = document.querySelectorAll(".card-close-btn");
const userInfo = document.querySelector("#user-info");
const dateElem = document.querySelectorAll(".date");
const timeElem = document.querySelector("#time");

// ---Data---
// Weather
const weatherLogo = document.querySelector("#weather-logo-container");
const weatherTemp = document.querySelectorAll(".temp");
const weatherDesc = document.querySelectorAll(".desc");
const weatherCity = document.querySelectorAll(".city");
const weatherImg = document.querySelector(".weather-img");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const feelsLike = document.querySelector(".feels-like");
const weatherRefreshBtn = document.querySelector("#refresh-weather");

// Quoute
const newQuoteBtn = document.querySelector(".new-quote-btn");
const prevQuoteBtn = document.querySelector("#previous-quote");

// Pomodoro
const pomodoroTypeContainer = document.querySelector(
  ".pomodoro-type-container",
);
const pomodoroStartBtnContainer = document.querySelectorAll(
  ".pomodoro-start-btn-container",
);
const pomodoroPauseBtnContainer = document.querySelectorAll(
  ".pomodoro-pause-btn-container",
);
const timer = document.querySelectorAll(".timer");
const pauseBtn = document.querySelectorAll(".pause-btn");
const pomoRestartBtn = document.querySelector(".pomodoro-restart-btn");
const sessionType = document.querySelectorAll(".session");
const timerProgressBar = document.querySelector(".timer-progress-bar");

// Goals
const showAddGoalBtn = document.querySelector(".show-add-goal");
const addGoalContainer = document.querySelector(".add-goal-container");
const addGoalInput = document.querySelector("#add-goal-input");
const addGoalBtn = document.querySelector(".add-goal-btn");
const goalsList = document.querySelector(".goals-list");
const noGoals = document.querySelector(".no-goals");
const goalCount = document.querySelector("#goals-count");
const goalsProgressBar = document.querySelectorAll(".goals-progress-bar");
const goalsProgress = document.querySelectorAll(".goals-progress");

// Todo
const addTaskInput = document.querySelector("#todo-input");
const addTaskBtn = document.querySelector(".add-task-btn");
const tasksList = document.querySelector(".tasks-list");
const taskFilters = document.querySelector(".task-filters");
const completedTasksFilterBtn = document.querySelector(
  ".completed-task-filter",
);
const importantTasksFilterBtn = document.querySelector(
  ".important-task-filter",
);
const completedTasksFilterOnBtn = document.querySelector(
  ".important-task-filter-on",
);
const totalTasks = document.querySelector(".total-tasks");
const tasksPending = document.querySelector(".task-pending");
const tasksCompleted = document.querySelector(".tasks-completed");
const todoProgressBar = document.querySelector(".todo-progress-bar");
const todoProgress = document.querySelector(".todo-progress");
const clearCompletedTaskBtn = document.querySelector(".clear-completed-task");

// Planner
const plannerList = document.querySelector(".planner-list");
const totalEventElem = document.querySelector(".total-events");
const eventPendingElem = document.querySelector(".events-pending");
const plannerProgressBar = document.querySelector(".planner-progress-bar");
const plannerProgress = document.querySelector(".planner-progress");

// Summary
const summaryTaskCompleted = document.querySelector("#summary-task-completed");
const summaryGoalAchived = document.querySelector("#summary-goals-achived");
const summaryFocusTime = document.querySelector("#summary-focus-time");
const summaryEventsPlanned = document.querySelector("#summary-event-planned");

// ---Responsive---
const asideContainer = document.querySelector(".aside-container");
const mobNavBar = document.querySelector(".nav-bar");
const mobMenu = document.querySelector(".mob-menu");

// <---FUNCTIONS--->
// ---Authentication---
function checkFreshUser() {
  if (!localStorage.getItem("users")) {
    displayRegitrationPage();
  } else {
    displayLoginPage();
  }
}
function displayRegitrationPage() {
  loginPage.style.display = "none";
  registrationPage.style.display = "flex";
}
function displayLoginPage() {
  registrationPage.style.display = "none";
  loginPage.style.display = "flex";
}
function registerUser(data) {
  for (const user of users) {
    if (user.username === data.username) {
      alert("Already have an account! Please login.");
      return;
    }
  }
  users.push(data);
  localStorage.setItem("users", JSON.stringify(users));
  displayLoginPage();
  alert("Registration successful! Now you can login.");
}
function loginUser(data) {
  let currUser = users?.find((user) => user.username === data.username);
  if (!currUser) {
    alert("Account not present! Please register.");
    return;
  }
  if (currUser.password === data.password) {
    currentUser = currUser;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    getScreen();
    getUsername();
    loadUserData();
    alert("You are logged in successfully.");
  } else {
    alert("Username or Password is incorrect!");
    return;
  }
}
function logoutUser() {
  localStorage.removeItem("currentUser");
  currentUser = null;
  getScreen();
}

// ---UI---
function getScreen() {
  if (currentUser === null) {
    mainApp.style.display = "none";
    checkFreshUser();
  } else {
    registrationPage.style.display = "none";
    loginPage.style.display = "none";
    mainApp.style.display = "flex";
  }
}
function setActiveNav(activeNav) {
  let navItems = [...navMenu.children];
  let inActiveNav = navItems.filter(
    (nav) => nav.dataset.item !== activeNav.dataset.item,
  );
  inActiveNav.forEach((nav) => nav.classList.remove("nav-item-active"));
  activeNav.classList.add("nav-item-active");
  getSection(activeNav, inActiveNav);
}
function getSection(activeNav, inActiveNav) {
  inActiveNav.forEach(
    (nav) => (sections[nav.dataset.item].style.display = "none"),
  );
  if (activeNav.dataset.item === "dashboard") {
    sections[activeNav.dataset.item].style.display = "grid";
  } else {
    sections[activeNav.dataset.item].style.display = "flex";
  }
}
function getUsername() {
  userInfo.textContent = currentUser.username;
}
function applyTimeTheme() {
  if (themeHour >= 5 && themeHour < 12) {
    document.body.className = "morning";
    changeNavItemColour("#47494b");
    timerProgressBar.style.setProperty(
      "--timer-gradient",
      `linear-gradient(135deg, #ff9966, #ffc371, #fff1b8)`,
    );
  } else if (themeHour >= 12 && themeHour < 17) {
    document.body.className = "afternoon";
    changeNavItemColour("#47494b");
    timerProgressBar.style.setProperty(
      "--timer-gradient",
      `linear-gradient(135deg, #4facfe, #00c6ff, #8ee4d6)`,
    );
  } else if (themeHour >= 17 && themeHour < 20) {
    document.body.className = "evening";
    changeNavItemColour("#47494b");
    timerProgressBar.style.setProperty(
      "--timer-gradient",
      `linear-gradient(135deg, #4b3fbb, #8b5cf6, #ec4899, #ff9966)`,
    );
  } else {
    document.body.className = "night";
    changeNavItemColour("white");
    timerProgressBar.style.setProperty(
      "--timer-gradient",
      `linear-gradient(135deg, #020617, #0f1b4d, #312e81)`,
    );
  }
}
function getAutomaticMode() {
  if (themeHour >= 5 && themeHour < 20) {
    return "light";
  } else {
    return "dark";
  }
}
function applyMode(mode) {
  currentMode = mode;

  if (mode === "auto") {
    applyTimeTheme();
    const automaticMode = getAutomaticMode();
    document.documentElement.dataset.mode = automaticMode;
  } else if (mode === "light") {
    changeNavItemColour("#47494b");
    document.documentElement.dataset.mode = "light";
    if (themeHour >= 5 && themeHour < 20) {
      applyTimeTheme();
    } else {
      document.body.className = "afternoon";
    }
  } else if (mode === "dark") {
    document.body.className = "night";
    changeNavItemColour("white");
    timerProgressBar.style.setProperty(
      "--timer-gradient",
      `linear-gradient(135deg, #020617, #0f1b4d, #312e81)`,
    );
    document.documentElement.dataset.mode = "dark";
  }

  localStorage.setItem("mode", mode);
  modeSelect.value = mode;
}
function getDateTime() {
  const now = Date.now();
  const dateOptions = {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  };
  const timeOptions = {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };
  const formattedDate = new Intl.DateTimeFormat("en-GB", dateOptions).format(
    now,
  );
  const formattedTime = new Intl.DateTimeFormat("en-US", timeOptions).format(
    now,
  );

  dateElem.forEach((elem) => (elem.textContent = formattedDate));
  timeElem.textContent = formattedTime;
}
function changeNavItemColour(colour) {
  if (isMobile()) {
    navMenu.querySelectorAll(".nav-item").forEach((item) => {
      item.style.color = colour;
    });
  }
}

// ---Data---
// Weather
function getWeather() {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      fetchWeatherData(lat, lon);
    },
    (error) => {
      console.error("Geolocation error:", error);
      alert("Error in getting user location! Using default location.");
      fetchWeatherData(26.8467, 80.9462);
    },
  );
}
async function fetchWeatherData(lat, lon) {
  const API_KEY = "df0b7f7cb0968435fd8333c197bd2b11";
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
  );
  const data = await response.json();
  loadWeather(data);
}
function loadWeather(data) {
  weatherLogo.innerHTML = weatherLogoType[data.weather[0].main];
  weatherImg.setAttribute(
    "src",
    `./assets/${weatherImages[data.weather[0].main]}`,
  );
  weatherTemp.forEach(
    (temp) => (temp.textContent = Math.trunc(data.main.temp)),
  );
  weatherDesc.forEach(
    (desc) => (desc.textContent = data.weather[0].description),
  );
  weatherCity.forEach(
    (city) => (city.textContent = `${data.name}, ${data.sys.country}`),
  );
  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = `${data.wind.speed} km/h`;
  feelsLike.textContent = Math.trunc(data.main.feels_like);
}
// Motivation
function loadQuote(data) {
  document.querySelectorAll(".quote").forEach((el) => {
    el.textContent = data.quote;
  });
  document.querySelectorAll(".author").forEach((el) => {
    el.textContent = data.author;
  });
}
async function getQuote() {
  let response = await fetch(`https://dummyjson.com/quotes/random`);
  let data = await response.json();
  if (data.quote.length >= 50) {
    getQuote();
    return;
  }
  newQuoteData.quote = data.quote;
  newQuoteData.author = data.author;
  loadQuote(newQuoteData);
}
// Pomodoro
function hideStartBtn() {
  pomodoroStartBtnContainer.forEach(
    (container) => (container.style.display = "none"),
  );
  pomodoroPauseBtnContainer.forEach(
    (container) => (container.style.display = "flex"),
  );
}
function showStartBtn() {
  pomodoroPauseBtnContainer.forEach(
    (container) => (container.style.display = "none"),
  );
  pomodoroStartBtnContainer.forEach(
    (container) => (container.style.display = "flex"),
  );
}
function updateTimer() {
  let min = Math.floor(remainingTime / 60);
  let sec = remainingTime % 60;
  timer.forEach(
    (e) =>
      (e.innerHTML = `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`),
  );
  timerProgressBar.style.background = `conic-gradient(white ${remainingBar}deg, rgba(255, 255, 255, 0.15) 0deg)`;
}
function startPomoInterval() {
  if (totalSummaryFocusTimeData.date !== dateToday) {
    totalSummaryFocusTimeData.count = 0;
    totalSummaryFocusTimeData.date = dateToday;
  }
  pomoInterval = setInterval(() => {
    if (activePomodoroType === "pomodoro") {
      if (totalSummaryFocusTimeData.date !== dateToday) {
        totalSummaryFocusTimeData.count = 0;
        totalSummaryFocusTimeData.date = dateToday;
      }
      totalSummaryFocusTimeData.count += 1;
    }
    remainingTime--;

    if (remainingTime <= 0) {
      remainingTime = 0;
      updateTimer();
      clearInterval(pomoInterval);
      if (activePomodoroType === "pomodoro") {
        alert("Time's Up , You can now take a break");
        activePomodoroType = "break";
      } else {
        alert("Break time's over! Get Back to work");
        activePomodoroType = "pomodoro";
      }
      resetPomodoroTimer();
      return;
    }
    let totalTime = activePomodoroType === "pomodoro" ? 1500 : 300;
    remainingBar = (remainingTime / totalTime) * 360;
    updateTimer();
  }, 1000);
}
function startPomodoroTimer() {
  isTimerPaused = false;
  hideStartBtn();
  remainingTime = activePomodoroType === "pomodoro" ? 1500 : 300;
  remainingBar = 360;
  startPomoInterval();
}
function resetPomoData() {
  remainingBar = 360;
  remainingTime = activePomodoroType === "pomodoro" ? 1500 : 300;
  let activeSession = activePomodoroType === "pomodoro" ? "Focus" : "Break";
  sessionType.forEach((s) => (s.textContent = `${activeSession} Session`));
  updateTimer();
}
function restartPomodoroTimer() {
  clearInterval(pomoInterval);
  loadSummaryFocusTime(totalSummaryFocusTimeData);
  resetPomoData();
  hideStartBtn();
  startPomoInterval();
}
function pausePomodoroTimer() {
  isTimerPaused = !isTimerPaused;
  if (isTimerPaused) {
    clearInterval(pomoInterval);
    loadSummaryFocusTime(totalSummaryFocusTimeData);
    pauseBtn.forEach((btn) => (btn.textContent = "Resume"));
  } else {
    isTimerPaused = false;
    startPomoInterval();
    pauseBtn.forEach((btn) => (btn.textContent = "Pause"));
  }
}
function resetPomodoroTimer() {
  clearInterval(pomoInterval);
  loadSummaryFocusTime(totalSummaryFocusTimeData);
  resetPomoData();
  showStartBtn();
}
// Goals
function showAddGoalContainer() {
  addGoalContainer.classList.add("is-active");
  showAddGoalBtn.classList.remove("closed");
  showAddGoalBtn.classList.add("opened");
  isAddGoalHidden = false;
}
function hideAddGoalContainer() {
  addGoalContainer.classList.remove("is-active");
  showAddGoalBtn.classList.remove("opened");
  showAddGoalBtn.classList.add("closed");
  isAddGoalHidden = true;
}
function emptyGoalListCheck(dailyGoals) {
  if (dailyGoals.length <= 0) {
    noGoals.style.display = "flex";
  } else {
    noGoals.style.display = "none";
  }
}
function loadGoalsList(data) {
  goalsList.innerHTML = "";
  data.forEach((d) => {
    const goal = document.createElement("li");
    goal.classList.add("goal");
    goal.dataset.id = d.gId;
    goal.dataset.status = d.status;
    goalsList.append(goal);
    goal.innerHTML = `
     <div class="goal-list-check">
                    <i class="fa-solid fa-check goal-list-check" id="goal-tick-icon"></i>
                  </div>
                  <div class="goal-text">
                    <p>${d.text}</p>
                  </div>
    `;
    let goalCheck = goal.querySelector(".goal-list-check");
    let tick = goalCheck.querySelector("#goal-tick-icon");
    let goalText = goal.querySelector(".goal-text");
    let isChecked = d.status === "completed" ? true : false;
    goalCheck.classList.toggle("goal-list-checked", isChecked);
    tick.style.display = isChecked ? "block" : "none";
    goalText.style.textDecoration = isChecked ? "line-through" : "none";
  });
}
function loadGoalProgressData(dailyGoals) {
  if (dailyGoals.length > 0) {
    let completedGoals = dailyGoals.filter((goal) => {
      return goal.status === "completed";
    });

    if (completedGoals) {
      let percentage =
        Math.trunc((completedGoals.length / dailyGoals.length) * 100) || 0;
      goalCount.innerHTML = `${completedGoals.length} / ${dailyGoals.length} Completed`;
      goalsProgress.forEach(
        (progress) => (progress.innerHTML = `${percentage}%`),
      );
      goalsProgressBar.forEach((progressBar) => {
        progressBar.style.setProperty("--before-width", `${percentage}%`);
      });
      summaryGoalAchived.textContent = `${percentage}%`;
    }
  }
}
function addGoalListerner() {
  let inputValue = addGoalInput.value.trim();
  if (inputValue === "") {
    alert("Please write a goal first.");
    return;
  }
  addGoal(inputValue);
  addGoalInput.value = "";
}
function addGoal(value) {
  let goal = {
    gId: Date.now(),
    text: value,
    status: "incomplete",
  };
  dailyGoals.push(goal);
  localStorage.setItem(
    `${currentUser.username}_goals`,
    JSON.stringify(dailyGoals),
  );
  hideAddGoalContainer();
  loadGoalsList(dailyGoals);
  loadGoalProgressData(dailyGoals);
}
function checkGoal(goal) {
  let currGoal = dailyGoals.find((data) => data.gId == goal.dataset.id);
  currGoal.status =
    currGoal.status === "incomplete" ? "completed" : "incomplete";
  localStorage.setItem(
    `${currentUser.username}_goals`,
    JSON.stringify(dailyGoals),
  );
  loadGoalsList(dailyGoals);
  loadGoalProgressData(dailyGoals);
}
function deleteGoal(dailyGoals) {
  const deleteTime = 24 * 60 * 60 * 1000;
  const filtered = dailyGoals.filter(
    (goal) => Date.now() - goal.gId < deleteTime,
  );
  if (filtered.length !== dailyGoals.length) {
    dailyGoals.length = 0;
    dailyGoals.push(...filtered);
    localStorage.setItem(
      `${currentUser.username}_goals`,
      JSON.stringify(dailyGoals),
    );
    loadGoalsList(dailyGoals);
    loadGoalProgressData(dailyGoals);
  }
}
// Todo
function loadTasksList(data) {
  tasksList.innerHTML = "";
  data.forEach((d) => {
    const task = document.createElement("li");
    task.classList.add("task");
    task.dataset.id = d.tId;
    task.dataset.status = d.status;
    task.dataset.category = d.category;
    tasksList.append(task);
    task.innerHTML = `
    <div class="task-check">
                    <i class="fa-solid fa-check task-check task-tick-icon"></i>
                  </div>
                  <p class="task-text">${d.text}</p>
                  <div class="task-btn-container">
                    <i class="fa-regular fa-star imp-task-btn"></i>
                    <i class="fa-solid fa-star imp-task-btn-marked"></i>
                  <i class="fa-regular fa-trash-can delete-task-btn"></i>
                  </div>
    `;
    let taskCheck = task.querySelector(".task-check");
    let tick = taskCheck.querySelector(".task-tick-icon");
    let taskText = task.querySelector(".task-text");
    let markTaskImpBtn = task.querySelector(".imp-task-btn");
    let markTaskUnImpBtn = task.querySelector(".imp-task-btn-marked");
    let taskDeleteBtn = task.querySelector(".delete-task-btn");
    let isChecked = d.status === "completed" ? true : false;
    let isImportant = d.category === "important" ? true : false;
    taskCheck.classList.toggle("task-list-checked", isChecked);
    tick.style.display = isChecked ? "block" : "none";
    taskText.style.textDecoration = isChecked ? "line-through" : "none";
    if (isImportant) {
      markTaskImpBtn.style.display = "none";
      markTaskUnImpBtn.style.display = "flex";
    } else {
      markTaskUnImpBtn.style.display = "none";
      markTaskImpBtn.style.display = "flex";
    }
  });
}
function loadTasksProgressData(tasks) {
  if (tasks.length >= 0) {
    let completedTasks = tasks.filter((task) => {
      return task.status === "completed";
    });
    totalTasks.innerHTML = `${tasks.length} Tasks`;
    let percentage =
      Math.trunc((completedTasks.length / tasks.length) * 100) || 0;
    tasksCompleted.innerHTML = `${completedTasks.length} Completed`;
    tasksPending.innerHTML = `${tasks.length - completedTasks.length} tasks remaining`;
    todoProgress.innerHTML = `${percentage}%`;
    todoProgressBar.style.setProperty("--before-width", `${percentage}%`);
    summaryTaskCompleted.textContent = completedTasks.length;
  }
}
function addTaskListener() {
  let inputValue = addTaskInput.value.trim();
  if (inputValue === "") {
    alert("Please write a task first.");
    return;
  }
  addTask(inputValue);
  addTaskInput.value = "";
}
function addTask(value) {
  let task = {
    tId: Date.now(),
    text: value,
    status: "incomplete",
    category: "unImportant",
  };
  tasks.push(task);
  localStorage.setItem(`${currentUser.username}_tasks`, JSON.stringify(tasks));
  loadTasksList(tasks);
  loadTasksProgressData(tasks);
  applyTasksFilter("all");
}
function checkTask(task) {
  let currTask = tasks.find((data) => data.tId == task.dataset.id);
  currTask.status =
    currTask.status === "incomplete" ? "completed" : "incomplete";
  localStorage.setItem(`${currentUser.username}_tasks`, JSON.stringify(tasks));
  loadTasksList(tasks);
  loadTasksProgressData(tasks);
  applyTasksFilter("all");
}
function markTaskImp(task) {
  let currTask = tasks.find((data) => data.tId == task.dataset.id);
  currTask.category = "important";
  localStorage.setItem(`${currentUser.username}_tasks`, JSON.stringify(tasks));
  loadTasksList(tasks);
  loadTasksProgressData(tasks);
  applyTasksFilter("all");
}
function markTaskUnImp(task) {
  let currTask = tasks.find((data) => data.tId == task.dataset.id);
  currTask.category = "unImportant";
  localStorage.setItem(`${currentUser.username}_tasks`, JSON.stringify(tasks));
  loadTasksList(tasks);
  loadTasksProgressData(tasks);
  applyTasksFilter("all");
}
function applyTasksFilter(activeTaskfilter) {
  let newTasks;
  if (activeTaskfilter === "completed" && !isCompletedTaskFilterOn) {
    isCompletedTaskFilterOn = true;
    newTasks = tasks.filter((task) => task.status === "completed");
    completedTasksFilterBtn.classList.add("tick-active");
    completedTasksFilterOnBtn.style.display = "none";
    importantTasksFilterBtn.style.display = "block";
  } else if (activeTaskfilter === "important") {
    newTasks = tasks.filter((task) => task.category === "important");
    completedTasksFilterBtn.classList.remove("tick-active");
    importantTasksFilterBtn.style.display = "none";
    completedTasksFilterOnBtn.style.display = "block";
  } else if (activeTaskfilter === "all" || isCompletedTaskFilterOn) {
    isCompletedTaskFilterOn = false;
    newTasks = [...tasks];
    completedTasksFilterBtn.classList.remove("tick-active");
    completedTasksFilterOnBtn.style.display = "none";
    importantTasksFilterBtn.style.display = "block";
  }
  loadTasksList(newTasks);
}
function deleteTask(task) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].tId == task.dataset.id) {
      tasks.splice(i, 1);
      break;
    }
  }
  localStorage.setItem(`${currentUser.username}_tasks`, JSON.stringify(tasks));
  loadTasksList(tasks);
  loadTasksProgressData(tasks);
  applyTasksFilter("all");
}
function clearCompletedTasks() {
  tasks = tasks.filter((task) => task.status !== "completed");
  localStorage.setItem(`${currentUser.username}_tasks`, JSON.stringify(tasks));
  loadTasksList(tasks);
  loadTasksProgressData(tasks);
  applyTasksFilter("all");
}

// Planner
function showPlanInput(currInput, currText, currBtnContainer) {
  currInput.style.display = "block";
  currText.style.display = "none";
  currBtnContainer.style.display = "none";
}
function getPlanInputData(currInput, currSlot) {
  currInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      let inputValue = currInput.value.trim();
      currSlot.text = inputValue;
      savePlanData(planData);
    }
  });
}
function savePlanData(planData) {
  localStorage.setItem(
    `${currentUser.username}_planData`,
    JSON.stringify(planData),
  );
  loadPlannerList(planData);
  loadPlannerProgressData(planData);
}
function loadPlannerList(planData) {
  if (!planData) {
    return;
  }
  let needSave = false;
  plannerList.innerHTML = "";
  planData.forEach((data) => {
    if (data.date !== dateToday && data.text !== "") {
      data.text = "";
      needSave = true;
    }
    let planRow = document.createElement("li");
    planRow.classList.add("planner-row");
    let dataPeriod = data.time.split(" ")[1];
    if (Number(data.id) === currentHour && dataPeriod === currentPeriod) {
      planRow.classList.add("active-slot");
    }
    planRow.dataset.time = data.id;

    planRow.innerHTML = `<div class="planner-time"><p>${data.time}</p></div>
                  <div class="planner-content glass-card">
                    <input
                      type="text"
                      class="planner-input"
                      placeholder="What's your plan?"
                    />
                    <p class="planner-text">${data.text}</p>
                    <div class="planner-btn-container">
                      <i class="fa-solid fa-pen plan-edit-btn"></i>
                      <i class="fa-regular fa-trash-can plan-delete-btn"></i>
                    </div>
                  </div>`;
    plannerList.append(planRow);
    const planInput = planRow.querySelector(".planner-input");
    const planText = planRow.querySelector(".planner-text");
    const planBtnContainer = planRow.querySelector(".planner-btn-container");
    if (data.text !== "") {
      planInput.style.display = "none";
      planText.style.display = "block";
      planBtnContainer.style.display = "flex";
    } else {
      showPlanInput(planInput, planText, planBtnContainer);
    }
  });
  if (needSave) {
    savePlanData(planData);
  }
}
function loadPlannerProgressData(planData) {
  if (!planData) {
    return;
  }
  let totalEvents = planData.filter((data) => data.text !== "");
  let pendingEvents = totalEvents.filter((event) => {
    let eventPeriod = event.time.split(" ")[1];
    let eventHour = Number(event.id);
    let normalizedEventHour = eventHour % 12;
    let normalizedCurrentHour = currentHour % 12;
    if (currentPeriod === eventPeriod) {
      return normalizedEventHour >= normalizedCurrentHour;
    } else if (currentPeriod === "AM" && eventPeriod === "PM") {
      return true;
    } else {
      return false;
    }
  });
  let completedEvents = totalEvents.length - pendingEvents.length;
  let percentage =
    Math.trunc((completedEvents / totalEvents.length) * 100) || 0;
  totalEventElem.textContent = `${totalEvents.length} Events`;
  eventPendingElem.textContent = `${pendingEvents.length} Pending`;
  plannerProgressBar.style.setProperty("--before-width", `${percentage}%`);
  plannerProgress.textContent = `${percentage}%`;
  summaryEventsPlanned.textContent = totalEvents.length;
}

// Summary
function loadSummaryFocusTime(totalSummaryFocusTimeData) {
  if (totalSummaryFocusTimeData.date !== dateToday) {
    totalSummaryFocusTimeData.count = 0;
  }
  let totalSummaryFocusTime = totalSummaryFocusTimeData.count;

  let focusSeconds = 0;
  let focusMins = 0;
  let focusHours = 0;

  if (totalSummaryFocusTime >= 3600) {
    focusHours = totalSummaryFocusTime / 3600;
    focusMins = (focusHours - Math.trunc(focusHours)) * 60;
    summaryFocusTime.textContent = `${Math.trunc(focusHours)}h ${Math.floor(focusMins)}m`;
  } else if (totalSummaryFocusTime >= 60) {
    focusMins = totalSummaryFocusTime / 60;
    focusSeconds = (focusMins - Math.trunc(focusMins)) * 60;
    summaryFocusTime.textContent = `${Math.trunc(focusMins)}m ${Math.floor(focusSeconds)}s`;
  } else {
    summaryFocusTime.textContent = `${totalSummaryFocusTime}s`;
  }
  if(currentUser){
    localStorage.setItem(
    `${currentUser.username}_focusTime`,
    JSON.stringify(totalSummaryFocusTimeData),
  );
  }
}
function loadUserData() {
  dailyGoals =
    JSON.parse(localStorage.getItem(`${currentUser.username}_goals`)) || [];
  tasks =
    JSON.parse(localStorage.getItem(`${currentUser.username}_tasks`)) || [];
  planData =
    JSON.parse(localStorage.getItem(`${currentUser.username}_planData`)) ||
    timeSlots;
  totalSummaryFocusTimeData = JSON.parse(
    localStorage.getItem(`${currentUser.username}_focusTime`),
  ) || { date: "", count: 0 };

  loadGoalsList(dailyGoals);
  loadGoalProgressData(dailyGoals);
  loadTasksList(tasks);
  loadTasksProgressData(tasks);
  loadPlannerList(planData);
  loadPlannerProgressData(planData);
  loadSummaryFocusTime(totalSummaryFocusTimeData);
}

// <---VARIABLES--->
// ---Authentication---
let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

// ---UI Variables---
let currentMode = localStorage.getItem("mode") || "auto";
let sections = {
  dashboard: document.querySelector(".cards"),
  weather: document.querySelector(".weather-card-container"),
  motivation: document.querySelector(".motivation-card-container"),
  pomodoro: document.querySelector(".pomodoro-card-container"),
  goals: document.querySelector(".goals-card-container"),
  todo: document.querySelector(".todo-card-container"),
  planner: document.querySelector(".planner-card-container"),
};

// ---Data---
// Date
let dateToday = new Date(Date.now()).toLocaleDateString();
let themeHour = new Date().getHours();
let currentTime = new Date(Date.now()).toLocaleTimeString();
let currentHour = Number(currentTime.split(":")[0]);
let currentPeriod = currentTime.split(" ")[1];
// Weather
const weatherLogoType = {
  Clear: `<i class="fa-solid fa-sun"></i>`,
  Clouds: `<i class="fa-solid fa-cloud"></i>`,
  Rain: `<i class="fa-solid fa-cloud-rain"></i>`,
  Drizzle: `<i class="fa-solid fa-cloud-rain"></i>`,
  Thunderstorm: `<i class="fa-solid fa-cloud-bolt"></i>`,
  Snow: `<i class="fa-solid fa-snowflake"></i>`,
  Mist: `<i class="fa-solid fa-smog"></i>`,
  Smoke: `<i class="fa-solid fa-smog"></i>`,
  Haze: `<i class="fa-solid fa-smog"></i>`,
  Fog: `<i class="fa-solid fa-smog"></i>`,
};
let weatherImages = {
  Clouds: `clouds.png`,
  Rain: `rain.png`,
  Snow: `snow.png`,
  Sunny: `sun.png`,
};

// Quote
let prevQuoteData = {
  quote: "The only way to do great work is to love what you do.",
  author: "Steve Jobs",
};
let newQuoteData = {
  quote: "The only way to do great work is to love what you do.",
  author: "Steve Jobs",
};

// Pomodoro
let activePomodoroType = "pomodoro";
let remainingTime;
let remainingBar;
let pomoInterval;
let isTimerPaused = false;

// Goals
let isAddGoalHidden = true;
let dailyGoals =
  JSON.parse(localStorage.getItem(`${currentUser?.username}_goals`)) || [];

// Todo
let tasks =
  JSON.parse(localStorage.getItem(`${currentUser?.username}_tasks`)) || [];
let isCompletedTaskFilterOn = false;

// Planner
const timeSlots = [
  { id: "08", time: "08:00 AM", date: "", text: "" },
  { id: "09", time: "09:00 AM", date: "", text: "" },
  { id: "10", time: "10:00 AM", date: "", text: "" },
  { id: "11", time: "11:00 AM", date: "", text: "" },
  { id: "12", time: "12:00 PM", date: "", text: "" },
  { id: "01", time: "01:00 PM", date: "", text: "" },
  { id: "02", time: "02:00 PM", date: "", text: "" },
  { id: "03", time: "03:00 PM", date: "", text: "" },
  { id: "04", time: "04:00 PM", date: "", text: "" },
  { id: "05", time: "05:00 PM", date: "", text: "" },
  { id: "06", time: "06:00 PM", date: "", text: "" },
];
let planData =
  JSON.parse(localStorage.getItem(`${currentUser?.username}_planData`)) ||
  timeSlots;

// Summary
let totalSummaryFocusTimeData = JSON.parse(
  localStorage.getItem(`${currentUser?.username}_focusTime`),
) || { date: "", count: 0 };

// ---Responsive---
const mobileQuery = window.matchMedia("(max-width: 820px)");

function isMobile() {
  return mobileQuery.matches;
}

// <---CALLS--->
// ---UI---
applyMode(currentMode);
getScreen();

// ---Authentication---
if (currentUser) getUsername();

// ---Data---
// Weather
getWeather();

// Quote
getQuote();

// Date and Time
getDateTime();
setInterval(() => {
  getDateTime();

  const now = new Date();
  const newTime = now.toLocaleTimeString();
  const newThemeHour = now.getHours();
  const newCurrentHour = Number(newTime.split(":")[0]);
  const newPeriod = newTime.split(" ")[1];

  if (newThemeHour !== themeHour) {
    themeHour = newThemeHour;
    if (currentMode === "auto") {
      applyMode("auto");
    }
  }

  if (newCurrentHour !== currentHour) {
    currentTime = newTime;
    currentHour = newCurrentHour;
    currentPeriod = newPeriod;
    loadPlannerList(planData);
    loadPlannerProgressData(planData);
  }

  const newDate = now.toLocaleDateString();
  if (newDate !== dateToday) {
    dateToday = newDate;
    loadPlannerList(planData);
    loadSummaryFocusTime(totalSummaryFocusTimeData);
  }
}, 60000);

// Goals
loadGoalsList(dailyGoals);
setInterval(() => {
  deleteGoal(dailyGoals);
  emptyGoalListCheck(dailyGoals);
}, 1000);
loadGoalProgressData(dailyGoals);

// Todo
loadTasksList(tasks);
loadTasksProgressData(tasks);

// Planner
loadPlannerList(planData);
loadPlannerProgressData(planData);

// Summary
loadSummaryFocusTime(totalSummaryFocusTimeData);

// <---EVENT LISTENER--->
// ---Authentication---
registerHereBtn.addEventListener("click", () => {
  displayRegitrationPage();
});
loginHereBtn.addEventListener("click", () => {
  displayLoginPage();
});
registrationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let formData = new FormData(e.target);
  let dataObject = Object.fromEntries(formData.entries());
  dataObject.username = dataObject.username.trim();
  if (dataObject.username === "" || dataObject.password === "") {
    alert("Please fill all the fields!");
    return;
  }
  registerUser(dataObject);
  e.target.reset();
});
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let formData = new FormData(e.target);
  let dataObject = Object.fromEntries(formData.entries());
  dataObject.username = dataObject.username.trim();
  if (dataObject.username === "" || dataObject.password === "") {
    alert("Please fill all the fields!");
    return;
  }
  loginUser(dataObject);
  e.target.reset();
});
logOutBtn.addEventListener("click", () => {
  logoutUser();
  alert("You are logged out! Please login.");
});

// ---UI---
// --Dashboard--
cards.addEventListener("click", (e) => {
  if (
    e.target.closest(`[data-type]`) &&
    !e.target.classList.contains("start-btn") &&
    !e.target.classList.contains("pause-btn") &&
    !e.target.classList.contains("pomodoro-reset-btn") &&
    !e.target.classList.contains("fa-rotate")
  ) {
    let activeSection = e.target.closest(`[data-type]`);
    if (!activeSection) {
      return;
    }
    let activeNav = document.querySelector(
      `[data-item="${activeSection.dataset.type}"]`,
    );
    setActiveNav(activeNav);
  } else {
    return;
  }
});
cardCloseBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    let activeNav = document.querySelector(`[data-item="dashboard"]`);
    setActiveNav(activeNav);
  });
});

// --Aside--
navMenu.addEventListener("click", (e) => {
  if (e.target.closest(`[data-item]`)) {
    let activeNav = e.target.closest(`[data-item]`);
    if (!activeNav) {
      return;
    }
    if (isMobile()) {
      asideContainer.style.display = "none";
    }
    setActiveNav(activeNav);
  }
});
modeSelect.addEventListener("change", () => {
  applyMode(modeSelect.value);
});

// ---Data---
// Weather
weatherRefreshBtn.addEventListener("click", () => {
  getWeather();
  alert("Weather data refreshed!");
});
// Quote
newQuoteBtn.addEventListener("click", () => {
  prevQuoteData.quote = newQuoteData.quote;
  prevQuoteData.author = newQuoteData.author;
  getQuote();
});
prevQuoteBtn.addEventListener("click", () => {
  loadQuote(prevQuoteData);
});

// Pomodoro
pomodoroTypeContainer.addEventListener("click", (e) => {
  if (e.target.closest(".type-pomodoro")) {
    activePomodoroType = "pomodoro";

    pomodoroTypeContainer
      .querySelector(".type-break")
      .classList.remove("pomodoro-active-type");

    e.target.closest(".type-pomodoro").classList.add("pomodoro-active-type");
    timer.forEach((e) => (e.innerHTML = `25:00`));
    resetPomodoroTimer();
  } else if (e.target.closest(".type-break")) {
    activePomodoroType = "break";

    pomodoroTypeContainer
      .querySelector(".type-pomodoro")
      .classList.remove("pomodoro-active-type");

    e.target.closest(".type-break").classList.add("pomodoro-active-type");
    timer.forEach((e) => (e.innerHTML = `05:00`));
    resetPomodoroTimer();
  } else {
    return;
  }
});
pomoRestartBtn.addEventListener("click", () => {
  restartPomodoroTimer();
});
pomodoroStartBtnContainer.forEach((container) => {
  container.addEventListener("click", (e) => {
    if (e.target.closest(".start-btn")) {
      startPomodoroTimer();
    } else {
      return;
    }
  });
});
pomodoroPauseBtnContainer.forEach((container) => {
  container.addEventListener("click", (e) => {
    if (e.target.closest(".pause-btn")) {
      pausePomodoroTimer();
    } else if (e.target.closest(".pomodoro-reset-btn")) {
      resetPomodoroTimer();
    } else {
      return;
    }
  });
});

// Goals
showAddGoalBtn.addEventListener("click", () => {
  if (isAddGoalHidden) {
    showAddGoalContainer();
  } else {
    hideAddGoalContainer();
  }
});
addGoalBtn.addEventListener("click", addGoalListerner);
addGoalInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addGoalListerner();
  }
});
goalsList.addEventListener("click", (e) => {
  if (e.target.classList.contains("goal-list-check")) {
    checkGoal(e.target.closest(".goal"));
  } else {
    return;
  }
});

// Todo
addTaskBtn.addEventListener("click", addTaskListener);
addTaskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTaskListener();
  }
});
tasksList.addEventListener("click", (e) => {
  if (e.target.classList.contains("task-check")) {
    checkTask(e.target.closest(".task"));
  } else if (e.target.classList.contains("imp-task-btn")) {
    markTaskImp(e.target.closest(".task"));
  } else if (e.target.classList.contains("imp-task-btn-marked")) {
    markTaskUnImp(e.target.closest(".task"));
  } else if (e.target.classList.contains("delete-task-btn")) {
    deleteTask(e.target.closest(".task"));
  } else {
    return;
  }
});
taskFilters.addEventListener("click", (e) => {
  if (e.target.closest(`[data-filter]`)) {
    let activeTaskfilter = e.target.closest(`[data-filter]`).dataset.filter;
    applyTasksFilter(activeTaskfilter);
  } else {
    return;
  }
});
clearCompletedTaskBtn.addEventListener("click", () => {
  clearCompletedTasks();
});

// Planner
plannerList.addEventListener("click", (e) => {
  let currPlanRow = e.target.closest(`[data-time]`);
  let currSlot = planData.find((data) => data.id === currPlanRow.dataset.time);
  let currInput = currPlanRow.querySelector(".planner-input");
  const currText = currPlanRow.querySelector(".planner-text");
  const currBtnContainer = currPlanRow.querySelector(".planner-btn-container");

  if (e.target.classList.contains("planner-input")) {
    currSlot.date = dateToday;
    getPlanInputData(currInput, currSlot);
  } else if (e.target.classList.contains("plan-edit-btn")) {
    showPlanInput(currInput, currText, currBtnContainer);
    currInput.value = currSlot.text;
    getPlanInputData(currInput, currSlot);
  } else if (e.target.classList.contains("plan-delete-btn")) {
    showPlanInput(currInput, currText, currBtnContainer);
    currSlot.text = "";
    savePlanData(planData);
  } else {
    return;
  }
});

if (isMobile()) {
  // <---EVENT LISTENER--->
  // ---UI---
  mobMenu.addEventListener("click", () => {
    asideContainer.style.display = "flex";
  });
  asideContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("aside-container")) {
      asideContainer.style.display = "none";
    } else {
      return;
    }
  });
}
