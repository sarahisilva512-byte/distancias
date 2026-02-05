
function calcularDistancia() {
  const x1 = parseFloat(document.getElementById("x1").value);
  const y1 = parseFloat(document.getElementById("y1").value);
  const x2 = parseFloat(document.getElementById("x2").value);
  const y2 = parseFloat(document.getElementById("y2").value);

  if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
    document.getElementById("pasos").innerHTML = 
      '<p style="color:red; text-align:center; font-weight:bold;">Ingresa números válidos.</p>';
    return;
  }

  const dx     = x2 - x1;
  const dy     = y2 - y1;
  const dx2    = dx * dx;
  const dy2    = dy * dy;
  const suma   = dx2 + dy2;
  const dist   = Math.sqrt(suma);

  // Pasos simplificados y con paréntesis mínimos pero correctos para MathJax
  let html = `
    \\((x_1, y_1) = (${x1}, ${y1}) \\quad (x_2, y_2) = (${x2}, ${y2})\\)

    \\begin{align*}
    d &= \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} \\\\
      &= \\sqrt{(${x2} - ${x1})^2 + (${y2} - ${y1})^2} \\\\
      &= \\sqrt{${dx}^2 + ${dy}^2} \\\\
      &= \\sqrt{${dx2} + ${dy2}} \\\\
      &= \\sqrt{${suma}} \\\\
      &= ${dist.toFixed(2)}
    \\end{align*}
  `;

  if (Number.isInteger(dist)) {
    html += `
      \\[ \\Large \\therefore \\ d = \\mathbf{${dist}} \\quad \\text{(distancia exacta)} \\]
    `;
  }

  document.getElementById("pasos").innerHTML = html;

  // Forzar renderizado (importante en algunos navegadores)
  if (window.MathJax && window.MathJax.typesetPromise) {
    window.MathJax.typesetPromise();
  }
}

window.onload = calcularDistancia;