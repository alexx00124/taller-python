/* Python se ejecuta en un worker aislado para poder detener ciclos infinitos. */
let pyodide;
self.onmessage = async ({ data }) => {
  try {
    if (!pyodide) {
      self.postMessage({ type: "loading" });
      importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");
      pyodide = await loadPyodide();
    }
    self.postMessage({ type: "ready" });
    const results = [];
    for (const input of data.inputs) {
      pyodide.globals.set("_student_code", data.code);
      pyodide.globals.set("_student_input", data.interactive ? JSON.stringify(data.answers) : JSON.stringify(input.split("\n")));
      pyodide.globals.set("_interactive", Boolean(data.interactive));
      const result = await pyodide.runPythonAsync(`
import sys, io, builtins, traceback, json

class LimitedOutput(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > 30000:
            raise RuntimeError("La salida es demasiado larga. Revisa si hay un ciclo infinito.")
        return super().write(text)

_old_stdout, _old_stderr, _old_input = sys.stdout, sys.stderr, builtins.input
_output = LimitedOutput()
_lines = iter(json.loads(_student_input))
_waiting = False
class _NeedInput(BaseException):
    pass
def _input(prompt=""):
    if prompt:
        print(prompt, end="")
    try:
        value = next(_lines)
        if _interactive:
            print(value)
        return value
    except StopIteration:
        if _interactive:
            raise _NeedInput()
        raise EOFError("Faltan datos de entrada. Escribe cada dato en una línea.")
try:
    sys.stdout = sys.stderr = _output
    builtins.input = _input
    exec(compile(_student_code, "<tu programa>", "exec"), {"__name__": "__main__"})
except _NeedInput:
    _waiting = True
except BaseException:
    traceback.print_exc(limit=3)
finally:
    sys.stdout, sys.stderr, builtins.input = _old_stdout, _old_stderr, _old_input
json.dumps({"output": _output.getvalue(), "waiting": _waiting})
`);
      const parsed = JSON.parse(result);
      if (parsed.waiting) {
        self.postMessage({ type: "input", output: parsed.output });
        return;
      }
      results.push(parsed.output);
    }
    self.postMessage({ type: "result", results });
  } catch (error) {
    self.postMessage({ type: "error", message: String(error) });
  }
};
