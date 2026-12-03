/*
 * Portal Educativo Historia
 * Corrección y calificación del quiz de «China en la actualidad».
 *
 * Cada pregunta del HTML declara su respuesta correcta en data-correct y
 * muestra una explicación propia. Este archivo solo se encarga de la
 * interacción, el progreso y la nota final.
 */

(function () {
  "use strict";

  var form = document.querySelector("[data-quiz]");
  if (!form) return;

  var questions = Array.prototype.slice.call(form.querySelectorAll("[data-question]"));
  if (!questions.length) return;

  var total = questions.length;
  var submit = form.querySelector("[data-quiz-submit]");
  var status = form.querySelector("[data-quiz-status]");
  var progressText = document.querySelector("[data-quiz-progress]");
  var progressBar = document.querySelector("[data-quiz-progress-bar]");
  var result = document.querySelector("[data-quiz-result]");
  var scoreEl = result ? result.querySelector("[data-quiz-score]") : null;
  var messageEl = result ? result.querySelector("[data-quiz-message]") : null;
  var detailEl = result ? result.querySelector("[data-quiz-detail]") : null;
  var retry = result ? result.querySelector("[data-quiz-retry]") : null;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function answeredCount() {
    return questions.filter(function (question) {
      return question.querySelector("input:checked");
    }).length;
  }

  function selectedValue(question) {
    var checked = question.querySelector("input:checked");
    return checked ? checked.value : null;
  }

  function updateProgress() {
    var count = answeredCount();

    if (progressText) progressText.textContent = count + " de " + total + " respondidas";
    if (progressBar) {
      progressBar.style.width = (count / total) * 100 + "%";
      if (progressBar.parentElement) {
        progressBar.parentElement.setAttribute("aria-valuenow", String(count));
      }
    }

    if (submit) submit.disabled = count < total;

    if (status) {
      if (count < total) {
        var missing = total - count;
        status.textContent =
          missing === 1 ? "Falta 1 pregunta." : "Faltan " + missing + " preguntas.";
      } else {
        status.textContent = "Todo listo. Puedes calcular tu calificación.";
      }
    }
  }

  function scoreMessage(score) {
    if (score >= 9) return "Excelente. Dominas las ideas centrales de la unidad.";
    if (score >= 7.5) return "Muy bien. Tienes una base sólida; revisa las preguntas falladas.";
    if (score >= 6) return "Bien. Comprendes lo esencial, pero conviene repasar algunos conceptos.";
    if (score >= 4) return "Suficiente. Vuelve a la página y repasa las reformas, la OMC y los desafíos.";
    return "Necesitas repasar. Lee de nuevo «China en la actualidad» y vuelve a intentarlo.";
  }

  questions.forEach(function (question) {
    var inputs = Array.prototype.slice.call(question.querySelectorAll("input[type='radio']"));
    var feedback = question.querySelector("[data-feedback]");
    var feedbackTitle = question.querySelector("[data-feedback-title]");
    var choices = Array.prototype.slice.call(question.querySelectorAll(".quiz-choice"));
    var correct = question.getAttribute("data-correct");

    if (feedback) {
      feedback.setAttribute("role", "status");
      feedback.setAttribute("aria-live", "polite");
    }

    inputs.forEach(function (input) {
      input.addEventListener("change", function () {
        if (!input.checked) return;

        inputs.forEach(function (other) {
          other.disabled = true;
        });

        choices.forEach(function (choice) {
          choice.classList.remove("is-correct", "is-wrong");
        });

        var isCorrect = input.value === correct;
        var selectedChoice = input.closest(".quiz-choice");
        if (selectedChoice) selectedChoice.classList.add(isCorrect ? "is-correct" : "is-wrong");

        if (!isCorrect) {
          var correctInput = question.querySelector("input[value='" + correct + "']");
          if (correctInput && correctInput.closest(".quiz-choice")) {
            correctInput.closest(".quiz-choice").classList.add("is-correct");
          }
        }

        if (feedback) {
          feedback.hidden = false;
          feedback.classList.toggle("is-wrong", !isCorrect);
        }
        if (feedbackTitle) {
          feedbackTitle.textContent = isCorrect ? "Correcto" : "Incorrecto";
        }

        question.classList.add("is-answered");
        updateProgress();

        // Evita que el navegador desplace la página al deshabilitar el radio.
        if (document.activeElement === input) {
          var label = input.closest(".quiz-choice");
          if (label) {
            label.setAttribute("tabindex", "-1");
            label.focus({ preventScroll: true });
          }
        }
      });
    });
  });

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (answeredCount() < total) {
        updateProgress();
        return;
      }

      var correctCount = questions.filter(function (question) {
        return selectedValue(question) === question.getAttribute("data-correct");
      }).length;

      var score = Math.round((correctCount / total) * 100) / 10;
      var wrong = [];

      questions.forEach(function (question, index) {
        if (selectedValue(question) !== question.getAttribute("data-correct")) {
          wrong.push(index + 1);
        }
      });

      if (!result || !scoreEl || !messageEl || !detailEl) return;

      scoreEl.textContent = score.toFixed(1).replace(".", ",");
      messageEl.textContent = scoreMessage(score);
      detailEl.innerHTML =
        "Acertaste " + correctCount + " de " + total + ". " +
        (wrong.length
          ? "Preguntas para repasar: " +
            wrong
              .map(function (number) {
                return '<a href="#pregunta-' + number + '">' + number + "</a>";
              })
              .join(", ") +
            "."
          : "Todas las respuestas son correctas.");

      result.hidden = false;
      result.focus({ preventScroll: true });
      result.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    });
  }

  if (retry) {
    retry.addEventListener("click", function () {
      form.reset();

      questions.forEach(function (question) {
        Array.prototype.slice.call(question.querySelectorAll("input")).forEach(function (input) {
          input.disabled = false;
        });
        Array.prototype.slice.call(question.querySelectorAll(".quiz-choice")).forEach(function (choice) {
          choice.classList.remove("is-correct", "is-wrong");
          choice.removeAttribute("tabindex");
        });
        question.classList.remove("is-answered");

        var feedback = question.querySelector("[data-feedback]");
        if (feedback) {
          feedback.hidden = true;
          feedback.classList.remove("is-wrong");
        }
        var title = question.querySelector("[data-feedback-title]");
        if (title) title.textContent = "";
      });

      if (result) result.hidden = true;
      updateProgress();

      var firstInput = questions[0].querySelector("input");
      if (firstInput) firstInput.focus({ preventScroll: true });
      questions[0].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  }

  updateProgress();
})();
