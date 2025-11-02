function gerarTabuada() {
  const x = parseInt(document.getElementById('valor').value);
  const saida = document.getElementById('resultado');

  if (isNaN(x)) {
    saida.textContent = 'Por favor, digite um número válido.';
    return;
  }

  let texto = '';
  for (let i = 1; i <= 10; i++) {
    texto += `${x} * ${i} = ${x * i}\n`;
  }

  saida.textContent = texto;
}
