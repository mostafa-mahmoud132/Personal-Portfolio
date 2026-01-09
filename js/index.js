let AllSection = document.querySelectorAll("section");
let AllAnchor = document.querySelectorAll("nav a");

//^scroll Sby
window.addEventListener("scroll", function () {
  scrollSby();
});

scrollSby();

function scrollSby() {
  let targetSection;

  for (let i = 0; i < AllSection.length; i++) {
    if (this.scrollY >= AllSection[i].offsetTop) {
      targetSection = AllSection[i].getAttribute("id");
    }
  }

  for (let i = 0; i < AllAnchor.length; i++) {
    if (AllAnchor[i].getAttribute("href") == `#${targetSection}`) {
      AllAnchor[i].classList.add("active");
    } else {
      AllAnchor[i].classList.remove("active");
    }
  }
}

let settings_toggle = document.getElementById("settings-toggle");
let settingsSidebar = document.getElementById("settings-sidebar");
let close_settings = document.getElementById("close-settings");

close_settings.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
  settings_toggle.classList.remove("show");
});

//^ changed themes
if (localStorage.getItem("theme")) {
  if (localStorage.getItem("theme") == "dark") {
    document.querySelector("html").classList.add("dark");
  } else {
    document.querySelector("html").classList.remove("dark");
  }
} else {
  localStorage.setItem("theme", "dark");
}

let buttonsColor = document.querySelectorAll("#theme-colors-grid button");

for (let i = 0; i < buttonsColor.length; i++) {
  buttonsColor[i].addEventListener("click", function () {
    let primary = this.dataset.primary;
    let secondary = this.dataset.secondary;

    document.documentElement.style.setProperty("--color-primary", primary);
    document.documentElement.style.setProperty("--color-secondary", secondary);

    buttonsColor.forEach(function (btn) {
      btn.classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "scale-110",
        "dark:ring-offset-slate-900"
      );
    });

    this.classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "scale-110",
      "dark:ring-offset-slate-900"
    );
  });
}

let scroll_to_topBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scroll_to_topBtn.classList.remove("opacity-0", "invisible");
    scroll_to_topBtn.classList.add("opacity-100", "visible");
  } else {
    scroll_to_topBtn.classList.add("opacity-0", "invisible");
    scroll_to_topBtn.classList.remove("opacity-100", "visible");
  }
});

scroll_to_topBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

document
  .getElementById("theme-toggle-button")
  .addEventListener("click", function () {
    document.querySelector("html").classList.toggle("dark");

    if (localStorage.getItem("theme") == "dark") {
      localStorage.setItem("theme", "light");
    } else {
      localStorage.setItem("theme", "dark");
    }
  });

//^said bar
document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
    document.getElementById("settings-toggle").classList.toggle("show");
  });
//جزء الفونت لحد ما اعدل عليه تاني
let AllfontsBtn = document.querySelectorAll(".fontt button");

if (localStorage.getItem("font")) var fontlocal = localStorage.getItem("font");

document.body.classList.remove("font-alexandria");
document.body.classList.remove("font-Tajawal");
document.body.classList.remove("font-cairo");

if (fontlocal == "cairo") {
  document.body.classList.add("font-cairo");
} else if (fontlocal == "alexandria") {
  document.body.classList.add("font-alexandria");
} else if (fontlocal == "tajawal") {
  document.body.classList.add("font-tajawal");
}

for (let i = 0; i < AllfontsBtn.length; i++) {
  if (AllfontsBtn[i].getAttribute("data-font") == fontlocal) {
    AllfontsBtn[i].classList.add("active");
  } else {
    AllfontsBtn[i].classList.remove("active");
  }
}

for (let i = 0; i < AllfontsBtn.length; i++) {
  AllfontsBtn[i].addEventListener("click", function () {
    for (let y = 0; y < AllfontsBtn.length; y++) {
      AllfontsBtn[y].classList.remove("active");
    }

    AllfontsBtn[i].classList.add("active");

    localStorage.setItem("font", AllfontsBtn[i].getAttribute("data-font"));

    document.body.classList.remove("font-alexandria");
    document.body.classList.remove("font-Tajawal");
    document.body.classList.remove("font-cairo");

    if (AllfontsBtn[i].getAttribute("data-font") == "alexandria") {
      document.body.classList.add("font-alexandria");
    } else if (AllfontsBtn[i].getAttribute("data-font") == "cairo") {
      document.body.classList.add("font-cairo");
    } else if (AllfontsBtn[i].getAttribute("data-font") == "tajawal") {
      document.body.classList.add("font-tajawal");
    }
  });
}
//جزء الفونت لحد ما اعدل عليه تاني اخره

let AllBtnNav = document.querySelectorAll("#portfolio-filters button");

for (let i = 0; i < AllBtnNav.length; i++) {
  AllBtnNav[i].addEventListener("click", function () {
    let AllCards = document.querySelectorAll(".portfolio-item");
    let categray = AllBtnNav[i].getAttribute("data-filter");

    for (let x = 0; x < AllBtnNav.length; x++) {
      AllBtnNav[x].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary"
      );
    }

    AllBtnNav[i].classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary"
    );

    for (let i = 0; i < AllCards.length; i++) {
      AllCards[i].style.transition = "all 0.3s ease 0s";
      AllCards[i].style.opacity = "0";
      AllCards[i].style.transform = "scale(0.6)";
      setTimeout(function () {
        AllCards[i].style.display = "none";
      }, 600);

      setTimeout(function () {
        if (
          AllCards[i].getAttribute("data-category") == categray ||
          categray == "all"
        ) {
          AllCards[i].style.display = "block";
          setTimeout(function () {
            AllCards[i].style.transition = "all 0.3s ease 0s";
            AllCards[i].style.opacity = "1";
            AllCards[i].style.transform = "scale(1)";
          }, 100);
        }
      }, 600);
    }
  });
}

let widthcard = document.querySelector(".testimonial-card").offsetWidth;
let index = 0;

document
  .getElementById("next-testimonial")
  .addEventListener("click", function () {
    index++;
    if (index == 4) {
      index = 0;
    }

    document.getElementById(
      "testimonials-carousel"
    ).style.transform = `translateX(${widthcard * index}px)`;
    updateIndicators();
  });
document
  .getElementById("prev-testimonial")
  .addEventListener("click", function () {
    index--;
    if (index < 0) {
      index = 3;
    }
    document.getElementById(
      "testimonials-carousel"
    ).style.transform = `translateX(${widthcard * index}px)`;
    updateIndicators();
  });
// Testimonials Carousel Indicators

let AllIndecatoers = document.querySelectorAll(".carousel-indicator");

function updateIndicators() {
  for (let i = 0; i < AllIndecatoers.length; i++) {
    if (i === index) {
      AllIndecatoers[i].classList.add("bg-accent", "scale-125");
      AllIndecatoers[i].classList.remove("bg-slate-400");
      AllIndecatoers[i].setAttribute("aria-selected", "true");
    } else {
      AllIndecatoers[i].classList.remove("bg-accent", "scale-125");
      AllIndecatoers[i].classList.add("bg-slate-400");
      AllIndecatoers[i].setAttribute("aria-selected", "false");
    }
  }
}

updateIndicators();

for (let i = 0; i < AllIndecatoers.length; i++) {
  AllIndecatoers[i].addEventListener("click", function () {
    index = i;

    document.getElementById(
      "testimonials-carousel"
    ).style.transform = `translateX(${widthcard * index}px)`;

    updateIndicators();
  });
}

let resetSettingsBtn = document.getElementById("reset-settings");

resetSettingsBtn.addEventListener("click", function () {
  document.documentElement.classList.add("dark");
  localStorage.setItem("theme", "dark");

  document.documentElement.style.setProperty("--color-primary", "#6366f1"); // Default Primary
  document.documentElement.style.setProperty("--color-secondary", "#8b5cf6"); // Default Secondary
  document.documentElement.style.setProperty("--color-accent", "#10b981"); // Default Accent

  buttonsColor.forEach(function (btn) {
    btn.classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "scale-110",
      "dark:ring-offset-slate-900"
    );
    btn.style.borderColor = "transparent";
  });

  if (buttonsColor[0]) {
    buttonsColor[0].classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "scale-110",
      "dark:ring-offset-slate-900"
    );
  }

  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo"
  );
  document.body.classList.add("font-tajawal");
  localStorage.setItem("font", "tajawal");

  buttonsFont.forEach(function (btn) {
    btn.classList.remove("active");
    if (btn.dataset.font === "tajawal") btn.classList.add("active");
  });

  settingsSidebar.classList.add("translate-x-full");
  settings_toggle.style.right = "0px";
});

// Custom Select - Project Type

let projectSelect = document.querySelector(
  '.custom-select[data-name="project-type"]'
);
let projectOptionsContainer = projectSelect.nextElementSibling;
// let projectOptionsContainer = projectSelect.parentElement.querySelector('.custom-options');
let projectOptionsList =
  projectOptionsContainer.querySelectorAll(".custom-option");
let projectSelectedText = projectSelect.querySelector(".selected-text");

projectSelect.addEventListener("click", function (e) {
  e.stopPropagation();
  let isOpen = !projectOptionsContainer.classList.contains("hidden");
  if (isOpen) {
    projectOptionsContainer.classList.add("hidden");
    projectSelect.setAttribute("aria-expanded", "false");
  } else {
    projectOptionsContainer.classList.remove("hidden");
    projectSelect.setAttribute("aria-expanded", "true");
  }
});

projectOptionsList.forEach(function (option) {
  option.addEventListener("click", function (e) {
    e.stopPropagation();
    projectSelectedText.textContent = option.dataset.value;
    projectOptionsContainer.classList.add("hidden");
    projectSelect.setAttribute("aria-expanded", "false");
  });
});

// Custom Select - Budget

let budgetSelect = document.querySelector('.custom-select[data-name="budget"]');
let budgetOptionsContainer = budgetSelect.nextElementSibling;
let budgetOptionsList =
  budgetOptionsContainer.querySelectorAll(".custom-option");
let budgetSelectedText = budgetSelect.querySelector(".selected-text");

budgetSelect.addEventListener("click", function (e) {
  e.stopPropagation();
  let isOpen = !budgetOptionsContainer.classList.contains("hidden");
  if (isOpen) {
    budgetOptionsContainer.classList.add("hidden");
    budgetSelect.setAttribute("aria-expanded", "false");
  } else {
    budgetOptionsContainer.classList.remove("hidden");
    budgetSelect.setAttribute("aria-expanded", "true");
  }
});

budgetOptionsList.forEach(function (option) {
  option.addEventListener("click", function (e) {
    e.stopPropagation();
    budgetSelectedText.textContent = option.dataset.value;
    budgetOptionsContainer.classList.add("hidden");
    budgetSelect.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", function () {
  projectOptionsContainer.classList.add("hidden");
  projectSelect.setAttribute("aria-expanded", "false");

  budgetOptionsContainer.classList.add("hidden");
  budgetSelect.setAttribute("aria-expanded", "false");
});


function checkInput(id, message) {
  const input = document.getElementById(id);
  let errorP = input.parentElement.querySelector("p.error");

  if (input.value.trim() === "") {
    if (!errorP) {
      errorP = document.createElement("p");
      errorP.className = "error";
      errorP.style.color = "red";
      errorP.style.fontSize = "14px";
      errorP.style.marginTop = "5px";
      errorP.textContent = message;
      input.parentElement.appendChild(errorP);
    }
    return false;
  } else {
    if (errorP) {
      errorP.remove();
    }
    return true;
  }
}

const btn = document.querySelector('button[type="submit"]');

btn.addEventListener("click", function (e) {
  e.preventDefault();

  const nameValid = checkInput("full-name", "يرجى إدخال الاسم كامل");
  const emailValid = checkInput("email", "يرجى إدخال الايميل");
  const detailsValid = checkInput("project-details", "يرجى إدخال التفاصيل");

  if (nameValid && emailValid && detailsValid) {
    success();

    document.getElementById("full-name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("project-details").value = "";
    document.getElementById("phone").value = "";

    document.querySelector('.custom-select[data-name="project-type"] .selected-text').textContent = "اختر نوع المشروع";
    document.querySelector('.custom-select[data-name="budget"] .selected-text').textContent = "اختر ميزانيتك التقريبية";
  }
});

function success() {
  let successMsg = document.createElement("div");
  successMsg.className = "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overlay";
  successMsg.innerHTML = `
    <div class="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-8 max-w-md mx-4 text-center box">
      <h1 class="text-3xl font-bold text-primary mb-4">تم إرسال رسالتك بنجاح!</h1>
      <p class="text-gray-600 dark:text-gray-300 mb-8">شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.</p>
      <button class="px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition hasnas">حسناً</button>
    </div>
  `;
  document.body.appendChild(successMsg);

  successMsg.querySelector(".hasnas").addEventListener("click", () => {
    successMsg.remove();
  });

  setTimeout(() => {
    if (document.body.contains(successMsg)) {
      successMsg.remove();
    }
  }, 5000);
}
