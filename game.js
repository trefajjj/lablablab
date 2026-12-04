// доступ к корзинам через get-метод и по порядковому номеру
let baskets = document.getElementsByClassName("basket");
let circleBasket = baskets[0];
let triangleBasket = baskets[1];

let shapesBox = document.getElementById("shapes");
let scoreText = document.getElementById("score");
let errorsText = document.getElementById("errors");
let message = document.querySelector("#message"); // доступ через query-метод

// количество фигур берём из настроек (если их нет - 8)
let count = Number(localStorage.getItem("count")) || 8;

let score = 0;
let errors = 0;
let selected = null; // выбранная фигура

// создаём фигуры
for (let i = 0; i < count; i++) {
  let shape = document.createElement("div");
  let title = document.createAttribute("title"); // атрибут как узел Attr

  if (Math.random() < 0.5) {
    shape.className = "shape circle";
    shape.setAttribute("data-type", "circle");
    shape.textContent = "●";
    title.value = "круг";
  } else {
    shape.className = "shape triangle";
    shape.setAttribute("data-type", "triangle");
    shape.textContent = "▲";
    title.value = "треугольник";
  }

  shape.setAttributeNode(title);
  shapesBox.append(shape);
}

// выбор фигуры
function selectShape(shape) {
  let old = document.querySelector(".selected");
  if (old) {
    old.classList.remove("selected");
  }
  shape.classList.add("selected");
  selected = shape;
  message.textContent = "Выбран " + shape.title + ". Теперь кликните на корзину";
}

// клик мышью по фигуре
shapesBox.addEventListener("click", function (event) {
  if (event.target.classList.contains("shape")) {
    selectShape(event.target);
  }
});

// касание пальцем (для телефона)
shapesBox.addEventListener("touchstart", function (event) {
  if (event.target.classList.contains("shape")) {
    selectShape(event.target);
  }
});

// положить выбранную фигуру в корзину
function putInBasket(basket) {
  if (selected == null) {
    message.textContent = "Сначала выберите фигуру";
    return;
  }

  if (selected.getAttribute("data-type") === basket.getAttribute("data-type")) {
    score = score + 10;
    scoreText.textContent = score;
    selected.parentNode.removeChild(selected); // удаляем фигуру с поля
    selected = null;
    message.textContent = "Правильно!";

    // если фигур не осталось - создаём своё событие
    if (shapesBox.children.length === 0) {
      document.dispatchEvent(new CustomEvent("levelcomplete"));
    }
  } else {
    errors = errors + 1;
    errorsText.textContent = errors;
    message.textContent = "Неправильно, это не та корзина!";
  }
}

// клик по корзинам (обработчики через on-свойство)
circleBasket.onclick = function () {
  putInBasket(circleBasket);
};
triangleBasket.onclick = function () {
  putInBasket(triangleBasket);
};

// клавиатура: 1 - круги, 2 - треугольники
document.addEventListener("keydown", function (event) {
  if (event.key === "1") {
    putInBasket(circleBasket);
  }
  if (event.key === "2") {
    putInBasket(triangleBasket);
  }
});

// своё событие: уровень пройден
document.addEventListener("levelcomplete", function () {
  let done = document.createElement("p");
  done.textContent = "Все фигуры разложены!";
  shapesBox.replaceWith(done); // заменяем пустое поле на надпись

  localStorage.setItem("score", score);
  localStorage.setItem("errors", errors);

  // через Promise ждём 1.5 секунды и переходим на экран результата
  let wait = new Promise(function (resolve) {
    setTimeout(resolve, 1500);
  });
  wait.then(function () {
    window.location.href = "finish.html";
  });
});
