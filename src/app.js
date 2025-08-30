import { registroSistema } from "./registro-sistema.js";
import { iniciarCLI } from "./cli-tool.js";
import { mostrarInformacionSistema } from "./system-monitor.js";

console.log("=== SYSTEM ANALITICS ===");
console.log("1. Registro del sistema");
console.log("2. CLI Tool");
console.log("3. Monitor del sistema\n");

process.stdin.setEncoding("utf-8");
process.stdin.on("data", (data) => {
  const opcion = data.trim();

  switch (opcion) {
    case "1":
      registroSistema();
      break;
    case "2":
      iniciarCLI();
      break;
    case "3":
      mostrarInformacionSistema();
      break;
    default:
      console.log("Opción no válida");
  }

  console.log("escoge un comando : ")
});

console.log("Selecciona una opción (1, 2 o 3): ");

