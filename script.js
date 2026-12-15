"use strict";

/* ---------- Lógica pura (testável com Node) ---------- */

/**
 * Valida os parâmetros do sorteio.
 * Retorna uma lista de erros: [{ campo, mensagem }].
 * `campo` é "quantidade", "minimo" ou "maximo".
 */
function validarSorteio(quantidade, min, max, semRepeticao) {
  const erros = [];

  if (!Number.isInteger(quantidade) || quantidade < 1) {
    erros.push({
      campo: "quantidade",
      mensagem: "A quantidade deve ser um número inteiro maior ou igual a 1.",
    });
  }

  if (!Number.isInteger(min)) {
    erros.push({
      campo: "minimo",
      mensagem: "Informe um número inteiro para o mínimo.",
    });
  }

  if (!Number.isInteger(max)) {
    erros.push({
      campo: "maximo",
      mensagem: "Informe um número inteiro para o máximo.",
    });
  }

  if (Number.isInteger(min) && Number.isInteger(max) && min >= max) {
    erros.push({
      campo: "maximo",
      mensagem: "O número máximo deve ser maior que o mínimo.",
    });
  }

  if (
    semRepeticao &&
    Number.isInteger(quantidade) &&
    quantidade >= 1 &&
    Number.isInteger(min) &&
    Number.isInteger(max) &&
    min < max &&
    quantidade > max - min + 1
  ) {
    erros.push({
      campo: "quantidade",
      mensagem:
        "Sem repetir, a quantidade não pode ser maior que os números do intervalo (" +
        (max - min + 1) +
        ").",
    });
  }

  return erros;
}

/** Gera um inteiro aleatório entre min e max, incluindo os dois extremos. */
function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Sorteia `quantidade` números inteiros entre min e max (extremos incluídos).
 * Com semRepeticao, usa um conjunto para garantir números únicos.
 * Lança Error se os parâmetros forem inválidos.
 */
function sortearNumeros(quantidade, min, max, semRepeticao) {
  const erros = validarSorteio(quantidade, min, max, semRepeticao);
  if (erros.length > 0) {
    throw new Error(erros[0].mensagem);
  }

  if (semRepeticao) {
    const sorteados = new Set();
    while (sorteados.size < quantidade) {
      sorteados.add(numeroAleatorio(min, max));
    }
    return [...sorteados];
  }

  const resultado = [];
  for (let i = 0; i < quantidade; i++) {
    resultado.push(numeroAleatorio(min, max));
  }
  return resultado;
}

/* Exportação condicional para os testes em Node (ignorada no navegador). */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { validarSorteio, sortearNumeros, numeroAleatorio };
}

/* ---------- Interface (só roda no navegador) ---------- */

if (typeof document !== "undefined") {
  const DURACAO_EMBARALHO_MS = 1500;
  const INTERVALO_EMBARALHO_MS = 70;

  const form = document.getElementById("form-sorteio");
  const campoQuantidade = document.getElementById("quantidade");
  const campoMinimo = document.getElementById("minimo");
  const campoMaximo = document.getElementById("maximo");
  const campoSemRepeticao = document.getElementById("sem-repeticao");
  const botaoSortear = document.getElementById("botao-sortear");
  const botaoNovamente = document.getElementById("botao-novamente");
  const status = document.getElementById("status");
  const secaoResultado = document.getElementById("secao-resultado");
  const listaResultado = document.getElementById("lista-resultado");

  const camposPorNome = {
    quantidade: campoQuantidade,
    minimo: campoMinimo,
    maximo: campoMaximo,
  };
  const errosPorNome = {
    quantidade: document.getElementById("erro-quantidade"),
    minimo: document.getElementById("erro-minimo"),
    maximo: document.getElementById("erro-maximo"),
  };

  const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");

  let sorteando = false;

  function limparErros() {
    for (const nome of Object.keys(camposPorNome)) {
      camposPorNome[nome].removeAttribute("aria-invalid");
      errosPorNome[nome].hidden = true;
      errosPorNome[nome].textContent = "";
    }
  }

  function mostrarErros(erros) {
    limparErros();
    for (const erro of erros) {
      const campo = camposPorNome[erro.campo];
      const caixa = errosPorNome[erro.campo];
      campo.setAttribute("aria-invalid", "true");
      caixa.textContent = "⚠ " + erro.mensagem;
      caixa.hidden = false;
    }
    status.textContent = "⚠ Verifique os campos destacados e tente de novo.";
    camposPorNome[erros[0].campo].focus();
  }

  function criarChips(valores, embaralhando) {
    listaResultado.textContent = "";
    valores.forEach((valor, indice) => {
      const chip = document.createElement("li");
      chip.className = embaralhando ? "chip embaralhando" : "chip";
      chip.textContent = valor;
      if (!embaralhando) {
        chip.style.animationDelay = indice * 90 + "ms";
      }
      listaResultado.appendChild(chip);
    });
  }

  function exibirResultado(resultado) {
    criarChips(resultado, false);
    secaoResultado.hidden = false;
    botaoNovamente.hidden = false;
    status.textContent =
      "✔ Sorteio concluído: " + resultado.join(", ") + ". Boa sorte!";
  }

  function realizarSorteio() {
    if (sorteando) return;

    const quantidade = Number(campoQuantidade.value);
    const min = Number(campoMinimo.value);
    const max = Number(campoMaximo.value);
    const semRepeticao = campoSemRepeticao.checked;

    const erros = validarSorteio(quantidade, min, max, semRepeticao);
    if (erros.length > 0) {
      mostrarErros(erros);
      return;
    }

    limparErros();
    const resultado = sortearNumeros(quantidade, min, max, semRepeticao);

    if (movimentoReduzido.matches) {
      exibirResultado(resultado);
      return;
    }

    sorteando = true;
    botaoSortear.disabled = true;
    botaoSortear.textContent = "Sorteando…";
    botaoNovamente.hidden = true;
    secaoResultado.hidden = false;
    status.textContent = "Sorteando…";

    const embaralhar = () => {
      const provisórios = [];
      for (let i = 0; i < quantidade; i++) {
        provisórios.push(numeroAleatorio(min, max));
      }
      criarChips(provisórios, true);
    };

    embaralhar();
    const intervalo = setInterval(embaralhar, INTERVALO_EMBARALHO_MS);

    setTimeout(() => {
      clearInterval(intervalo);
      sorteando = false;
      botaoSortear.disabled = false;
      botaoSortear.textContent = "Sortear";
      exibirResultado(resultado);
    }, DURACAO_EMBARALHO_MS);
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    realizarSorteio();
  });

  botaoNovamente.addEventListener("click", realizarSorteio);

  for (const campo of [campoQuantidade, campoMinimo, campoMaximo]) {
    campo.addEventListener("input", () => {
      campo.removeAttribute("aria-invalid");
      errosPorNome[campo.id].hidden = true;
    });
  }
}
