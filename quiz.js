// Builds the quiz from the "questions" list in each lecture page.
const box = document.getElementById("quiz");
const form = document.createElement("form");

function add(parent, tag, text) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  parent.appendChild(el);
  return el;
}

questions.forEach(function (item, i) {
  const set = add(form, "fieldset");
  add(set, "legend", (i + 1) + ". " + item.q);
  item.options.forEach(function (option, j) {
    const label = add(set, "label");
    const radio = add(label, "input");
    radio.type = Array.isArray(item.answer) ? "checkbox" : "radio";
    radio.name = "q" + i;
    radio.value = j + 1;
    label.append(" " + option);
  });
  add(set, "small");
});

add(form, "button", "Check score");
const retry = add(form, "button", "Try again");
retry.type = "button";
const result = add(form, "p");
result.id = "result";
box.appendChild(form);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let score = 0;
  form.querySelectorAll("fieldset").forEach(function (set, i) {
    const picked = Array.from(set.querySelectorAll("input:checked"), function (x) { return Number(x.value); });
    const right = [].concat(questions[i].answer);
    const ok = picked.join() === right.join();
    if (ok) score++;
    const names = right.map(function (n) { return questions[i].options[n - 1]; }).join(" | ");
    set.querySelector("small").textContent =
      (ok ? "Correct. " : "Wrong. Correct answer: " + names + ". ") + (questions[i].why || "");
  });
  result.textContent = "Score: " + score + " / " + questions.length;
  try {
    const key = "best:" + location.pathname;
    const old = JSON.parse(localStorage.getItem(key));
    if (!old || score / questions.length >= old.score / old.total) {
      localStorage.setItem(key, JSON.stringify({ score: score, total: questions.length }));
    }
  } catch (err) {}
});

retry.addEventListener("click", function () {
  form.reset();
  result.textContent = "";
  form.querySelectorAll("fieldset").forEach(function (set) {
    set.querySelector("small").textContent = "";
  });
});
