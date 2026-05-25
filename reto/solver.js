const ValorFijo = 2395;

function encontrarPrimera() {
  const codigos = [
    ...Array.from({ length: 26 }, (_, i) => 65 + i), // A-Z
    ...Array.from({ length: 26 }, (_, i) => 97 + i), // a-z
  ];

  const codigosSet = new Set(codigos);

  for (const c0 of codigos) {
    for (const c1 of codigos) {
      for (const c2 of codigos) {
        for (const c3 of codigos) {
          const restante = ValorFijo - c0 * 3 - c1 * 4 - c2 * 5 - c3 * 6;
          if (restante > 0 && restante % 7 === 0 && codigosSet.has(restante / 7)) {
            return String.fromCharCode(c0, c1, c2, c3, restante / 7);
          }
        }
      }
    }
  }

  return null;
}

const solucion = encontrarPrimera();
console.log(solucion ? `Primera solución: "${solucion}"` : "Sin solución");
