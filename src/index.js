// Point d'entrée de l'application.
export function addition(a, b) {
  return a + b;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("App révision prête.");
}
