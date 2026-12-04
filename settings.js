// доступ к форме и полю по имени (параметр name)
let form = document.forms["settingsForm"];
let countInput = form.elements["count"];

let hint = document.getElementById("hint");
let saved = document.getElementById("saved");

// если настройки уже сохраняли, показываем старое значение
let oldCount = localStorage.getItem("count");
if (oldCount) {
  countInput.value = oldCount;
}

// поле получило фокус - показываем подсказку
countInput.addEventListener("focus", function () {
  hint.hidden = false;
});

// поле потеряло фокус - прячем подсказку
countInput.addEventListener("blur", function () {
  hint.hidden = true;
});

// сохранение настроек (обработчик через on-свойство)
form.onsubmit = function (event) {
  event.preventDefault(); // чтобы страница не перезагружалась

  let count = Number(countInput.value);
  if (count < 4 || count > 20) {
    hint.hidden = false;
    return;
  }

  localStorage.setItem("count", count);
  saved.hidden = false;
};
