// Set the real WhatsApp number here, in international format without + or spaces (for example 923001234567).
var WHATSAPP = "92XXXXXXXXXX";

var paths = {
  student: {
    t: "Start with Digital Marketing or Freelancing",
    d: "Build a portfolio that you can show on Fiverr, Upwork or in a job interview. Ask us about batches that fit around your studies."
  },
  pro: {
    t: "Add a skill without leaving your job",
    d: "Digital Marketing or Web Development Basics can move you into a new role or start a side income. Ask about evening and weekend options."
  },
  adult: {
    t: "Begin with Digital Basics for Beginners",
    d: "Learn at a comfortable pace, then move on to freelancing or online selling and put your experience to work."
  },
  home: {
    t: "Try Freelancing or Graphic Design",
    d: "Both can be done from home. Learn the skill, build a few sample projects and set up your profile to find clients."
  }
};

var pathEl = document.getElementById("path");
var tabs = document.querySelectorAll(".tabs button");

function showPath(k) {
  if (!pathEl || !paths[k]) return;
  pathEl.innerHTML = "";
  var s = document.createElement("strong");
  s.textContent = paths[k].t;
  var p = document.createElement("p");
  p.textContent = paths[k].d;
  var a = document.createElement("a");
  var prefix = pathEl.dataset.enquireHref || "pages/enquire.html";
  a.href = prefix + "?path=" + encodeURIComponent(k);
  a.className = "next";
  a.textContent = "Ask about this path";
  pathEl.appendChild(s);
  pathEl.appendChild(p);
  pathEl.appendChild(a);
  tabs.forEach(function (b) {
    b.setAttribute("aria-selected", b.dataset.k === k ? "true" : "false");
  });
}

if (tabs.length && pathEl) {
  tabs.forEach(function (b) {
    b.addEventListener("click", function () {
      showPath(b.dataset.k);
    });
  });
  showPath("student");
}

var form = document.getElementById("form");
if (form) {
  var params = new URLSearchParams(window.location.search);
  var preCourse = params.get("course");
  var prePath = params.get("path");
  var courseSelect = document.getElementById("c");
  var msgBox = document.getElementById("m");

  if (preCourse && courseSelect) {
    for (var i = 0; i < courseSelect.options.length; i++) {
      if (courseSelect.options[i].value === preCourse) {
        courseSelect.selectedIndex = i;
        break;
      }
    }
  }

  if (prePath && paths[prePath] && msgBox && !msgBox.value) {
    msgBox.value = "Interested in the '" + paths[prePath].t + "' path.";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var note = document.getElementById("note");
    var name = document.getElementById("n").value.trim();
    if (!name) {
      note.textContent = "Please enter your name so we know who to reply to.";
      return;
    }
    if (WHATSAPP.indexOf("X") !== -1) {
      note.textContent = "This form isn’t connected yet. Please contact us directly.";
      return;
    }
    var phoneVal = document.getElementById("p").value.trim();
    var msgVal = document.getElementById("m").value.trim();
    var text =
      "Hello PTH Softech, I’m " +
      name +
      ". I’m interested in: " +
      courseSelect.value +
      "." +
      (phoneVal ? " My number: " + phoneVal + "." : "") +
      (msgVal ? " " + msgVal : "");
    note.textContent = "";
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
}
