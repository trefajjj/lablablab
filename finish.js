// показываем результат, который сохранила игра
document.getElementById("score").textContent = localStorage.getItem("score");
document.getElementById("errors").textContent = localStorage.getItem("errors");
