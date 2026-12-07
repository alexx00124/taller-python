const $ = (selector) => document.querySelector(selector);
const exercises = groups.flatMap(([group, items]) => items.map(([id, title, description, hint, tests]) => ({ group, id, title, description, hint, tests })));
const dialog = $("#exercise-dialog");
let current, worker, timer, mode, answers = [], runningCode = "";
const starter = '# Escribe tu solución aquí\n\n';
const editor = typeof CodeMirror !== "undefined" ? CodeMirror.fromTextArea($("#code"), {
  mode: "python", theme: "material-darker", lineNumbers: true, indentUnit: 4,
  extraKeys: { Tab: (cm) => cm.replaceSelection("    ", "end") }
}) : null;
const getCode = () => editor ? editor.getValue() : $("#code").value;
function setCode(value) { if (editor) editor.setValue(value); else $("#code").value = value; }
if (editor) editor.on("change", () => { if (current) storageSet(`taller-python-${current.id}`, editor.getValue()); });

function render() {
  const query = $("#search").value.toLocaleLowerCase("es").trim();
  const filter = $("#filter").value;
  let count = 0;
  $("#list").replaceChildren();
  groups.forEach(([name]) => {
    const items = exercises.filter((e) => e.group === name && `${e.id} ${e.title} ${e.description}`.toLocaleLowerCase("es").includes(query) && (filter === "all" || (filter === "main" ? /^\d+$/.test(e.id) : /[a-z]$/.test(e.id))));
    if (!items.length) return;
    count += items.length;
    const section = document.createElement("section");
    section.className = "group";
    const heading = document.createElement("div");
    heading.className = "group-title";
    const number = document.createElement("span");
    number.textContent = String(groups.findIndex(([group]) => group === name) + 1).padStart(2, "0");
    heading.append(number, document.createTextNode(name));
    const cards = document.createElement("div");
    cards.className = "cards";
    items.forEach((exercise) => {
      const button = document.createElement("button");
      button.className = "card";
      const top = document.createElement("div");
      top.className = "card-top";
      const label = document.createElement("span");
      label.textContent = `EJERCICIO ${exercise.id.toUpperCase()} · ${/^\d+$/.test(exercise.id) ? "PRINCIPAL" : "PROPUESTO"}`;
      const arrow = document.createElement("span"); arrow.textContent = "↗";
      top.append(label, arrow);
      const title = document.createElement("h3"); title.textContent = exercise.title;
      const description = document.createElement("p"); description.textContent = exercise.description.length > 90 ? exercise.description.slice(0, 87) + "..." : exercise.description;
      button.append(top, title, description);
      button.addEventListener("click", () => openExercise(exercise));
      cards.append(button);
    });
    section.append(heading, cards);
    $("#list").append(section);
  });
  $("#empty").hidden = count !== 0;
}

function storageGet(key) { try { return localStorage.getItem(key); } catch { return null; } }
function storageSet(key, value) { try { localStorage.setItem(key, value); } catch {} }
function openExercise(exercise) {
  current = exercise;
  $("#exercise-label").textContent = `EJERCICIO ${exercise.id.toUpperCase()} · ${exercise.group.toUpperCase()}`;
  $("#exercise-title").textContent = exercise.title;
  $("#description").textContent = exercise.description;
  $("#hint").textContent = exercise.hint;
  const sample = exercise.tests?.[0];
  $("#example-box").hidden = !sample || sample[0].length > 120;
  const sampleInputs = sample?.[0] ? sample[0].split("\n") : [];
  $("#example").textContent = sample
    ? sampleInputs.length
      ? `Al ejecutar, cuando el programa solicite cada dato, escribe estos valores uno por uno en el panel de resultado y pulsa Enter después de cada uno:\n${sample[0]}\n\nEn el resultado busca: ${sample[1].join(", ")}.`
      : `Este ejemplo no necesita datos de entrada. Ejecuta tu código y busca en el resultado: ${sample[1].join(", ")}.`
    : "";
  setCode(storageGet(`taller-python-${exercise.id}`) ?? starter);
  $("#console-form").hidden = true;
  $("#console-input").value = "";
  $("#output").textContent = "Aquí aparecerá el resultado de tu programa.";
  $("#status").textContent = "Listo para comenzar";
  $("#check").disabled = !exercise.tests;
  $("#check").title = exercise.tests ? "" : "Este ejercicio de reflexión requiere revisión manual.";
  if (!exercise.tests) $("#output").textContent = "Este ejercicio es de reflexión. Ejecuta tu código y revisa tu explicación con tu docente.";
  dialog.showModal();
  if (editor) editor.refresh();
  history.replaceState(null, "", `#ejercicio-${exercise.id}`);
}
function stop(message) {
  clearTimeout(timer);
  if (worker) worker.terminate();
  worker = null;
  $("#console-form").hidden = true;
  $("#run").disabled = false;
  $("#check").disabled = !current?.tests;
  $("#stop").disabled = true;
  if (message) { $("#status").textContent = "Detenido"; $("#output").textContent = message; }
}
function matchOutput(output, expected) {
  // Comparar tokens evita que "par" coincida con "impar" o 1 con 100.
  const tokens = output.toLowerCase().match(/-?\d+(?:[.,]\d+)?|[a-záéíóúñ]+/g) || [];
  let position = 0;
  return expected.every((value) => {
    const wanted = value.toLowerCase();
    const found = tokens.slice(position).findIndex((token) => {
      if (/^-?\d/.test(wanted) && /^-?\d/.test(token)) {
        const actual = Number(token.replace(",", "."));
        const number = Number(wanted);
        return Math.abs(actual - number) <= (wanted.includes(".") ? 0.01 : 1e-9);
      }
      return token === wanted;
    });
    if (found < 0) return false;
    position += found + 1;
    return true;
  });
}
function explainError(output) {
  if (!output.includes("Traceback (most recent call last)") && !/SyntaxError:|IndentationError:/.test(output)) return "";
  const location = output.match(/File "<tu programa>", line (\d+)/);
  const line = location ? ` en la línea ${location[1]}` : "";
  let explanation;
  if (/ValueError: could not convert string to float: ''|ValueError: invalid literal for int\(\) with base 10: ''/.test(output)) {
    explanation = "Tu programa intentó convertir un dato vacío en número. Cuando el programa solicite un dato, escribe un número en el panel de resultado antes de pulsar Enter.";
  } else if (/ValueError:.*(float|int)/.test(output)) {
    explanation = "Tu programa esperaba un número, pero recibió un dato que no pudo convertir. Revisa los datos de entrada: usa dígitos y, para decimales, un punto (por ejemplo, 3.5).";
  } else if (/EOFError:/.test(output)) {
    explanation = "Tu programa pidió más datos de los disponibles para esta prueba. Revisa cuántas veces llamas a input() y si un ciclo está solicitando datos demasiadas veces.";
  } else if (/IndentationError:|TabError:/.test(output)) {
    explanation = `Hay un problema con los espacios al comienzo de una línea${line}. Las instrucciones dentro de if, else, for y while deben llevar sangría; normalmente se usan cuatro espacios.`;
  } else if (/SyntaxError:.*Maybe you meant '==' or ':=' instead of '='/.test(output)) {
    explanation = `Hay un error de sintaxis${line}. Para comparar si dos valores son iguales en una condición, usa dos signos iguales (==), no uno (=). Por ejemplo: if a == b:`;
  } else if (/SyntaxError:/.test(output)) {
    explanation = `Python no entiende cómo está escrita una instrucción${line}. Revisa paréntesis, comillas y los dos puntos (:) después de if, else, for o while.`;
  } else if (/NameError:/.test(output)) {
    explanation = `Usaste un nombre que Python no conoce${line}. Revisa si creaste la variable antes de usarla y si la escribiste igual: Python distingue mayúsculas y minúsculas.`;
  } else if (/ZeroDivisionError:/.test(output)) {
    explanation = `Tu programa intentó dividir entre cero${line}. Comprueba el divisor antes de hacer la operación; por ejemplo, revisa si ingresaste datos antes de calcular un promedio.`;
  } else if (/TypeError:/.test(output)) {
    explanation = `Intentaste combinar o usar valores de tipos incompatibles${line}. Recuerda que input() devuelve texto: usa int() o float() si necesitas hacer cálculos.`;
  } else if (/IndexError:/.test(output)) {
    explanation = `Intentaste acceder a una posición que no existe en una lista o texto${line}. Recuerda que las posiciones empiezan en 0.`;
  } else if (/La salida es demasiado larga/.test(output)) {
    explanation = "El programa imprimió demasiado. Comprueba si hay un ciclo que nunca termina o una impresión que se repite más veces de las necesarias.";
  } else {
    explanation = `Python encontró un problema${line}. Compara esa línea con las instrucciones del ejercicio. Como este error no tiene una traducción disponible, incluimos el detalle original:`;
    return `💡 Qué revisar:\n${explanation}\n\n${output}`;
  }
  const sourceLine = location ? getCode().split("\n")[Number(location[1]) - 1] : null;
  const previousOutput = output.split("Traceback (most recent call last)")[0].trim();
  return `${previousOutput ? `Salida antes del error:\n${previousOutput}\n\n` : ""}💡 Qué revisar:\n${explanation}${sourceLine ? `\n\nLínea ${location[1]}:\n${sourceLine.trim()}` : ""}`;
}
function execute(checking) {
  stop();
  mode = checking ? "check" : "run";
  answers = [];
  runningCode = getCode();
  $("#run").disabled = $("#check").disabled = true;
  $("#stop").disabled = false;
  $("#status").textContent = "Cargando Python…";
  $("#output").textContent = "La primera carga descarga Python desde internet; puede tardar unos segundos.";
  worker = new Worker("worker.js?v=interactive-2");
  timer = setTimeout(() => stop("La carga tardó demasiado. Comprueba tu conexión a internet y vuelve a intentarlo."), 90000);
  worker.onmessage = ({ data }) => {
    if (data.type === "ready") {
      $("#status").textContent = "Ejecutando…";
      clearTimeout(timer);
      timer = setTimeout(() => stop("La ejecución tardó demasiado y se detuvo. Revisa si hay un ciclo infinito."), checking ? 15000 : 8000);
    } else if (data.type === "input") {
      clearTimeout(timer);
      $("#status").textContent = "Esperando tu respuesta";
      $("#output").textContent = data.output;
      $("#console-form").hidden = false;
      $("#console-input").value = "";
      $("#console-input").focus();
      $("#console-form").scrollIntoView({ block: "nearest" });
    } else if (data.type === "error") {
      stop(); $("#status").textContent = "Error"; $("#output").textContent = `No se pudo iniciar Python: ${data.message}`;
    } else if (data.type === "result") {
      stop(); $("#status").textContent = "Finalizado";
      if (mode === "run") $("#output").textContent = explainError(data.results[0]) || data.results[0] || "(El programa terminó sin imprimir nada.)";
      else {
        const lines = current.tests.map(([input, expected], i) => {
          const output = data.results[i];
          const error = explainError(output);
          const ok = !error && matchOutput(output, expected);
          return `${ok ? "✓" : "✗"} Caso ${i + 1}: ${ok ? "resultado esperado encontrado" : `revisa este caso\nEntrada:\n${input || "(sin datos)"}\nSe esperaba encontrar, en orden: ${expected.join(", ")}\nTu salida:\n${error || output || "(vacía)"}\n\nPista del ejercicio: ${current.hint}`}`;
        });
        $("#output").textContent = `${lines.join("\n\n")}\n\nEstas pruebas son orientativas: superar los ejemplos no garantiza que todos los casos sean correctos.`;
      }
    }
  };
  worker.onerror = (event) => { stop(); $("#status").textContent = "Error"; $("#output").textContent = `No se pudo ejecutar Python: ${event.message}. Comprueba tu conexión.`; };
  worker.postMessage({ code: runningCode, inputs: checking ? current.tests.map((test) => test[0]) : [""], interactive: !checking, answers });
}
$("#console-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!worker || mode !== "run") return;
  answers.push($("#console-input").value);
  $("#console-form").hidden = true;
  $("#status").textContent = "Ejecutando…";
  timer = setTimeout(() => stop("La ejecución tardó demasiado y se detuvo. Revisa si hay un ciclo infinito."), 8000);
  worker.postMessage({ code: runningCode, inputs: [""], interactive: true, answers });
});
$("#search").addEventListener("input", render);
$("#filter").addEventListener("change", render);
$("#code").addEventListener("input", () => storageSet(`taller-python-${current.id}`, $("#code").value));
$("#code").addEventListener("keydown", (event) => {
  if (event.key === "Tab") { event.preventDefault(); const el = event.target; el.setRangeText("    ", el.selectionStart, el.selectionEnd, "end"); el.dispatchEvent(new Event("input")); }
});
$("#run").addEventListener("click", () => execute(false));
$("#check").addEventListener("click", () => execute(true));
$("#stop").addEventListener("click", () => stop("Ejecución detenida. Puedes corregir el código y volver a intentarlo."));
$("#reset").addEventListener("click", () => { if (confirm("¿Restaurar el código inicial de este ejercicio? Se perderá tu solución guardada.")) { setCode(starter); storageSet(`taller-python-${current.id}`, starter); } });
$("#close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => { stop(); history.replaceState(null, "", "#ejercicios"); });
$("#total").textContent = exercises.length;
render();
const initial = exercises.find((e) => `#ejercicio-${e.id}` === location.hash);
if (initial) openExercise(initial);
