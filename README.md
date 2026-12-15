▶ Ver funcionando: https://cauanicordeiro.github.io/numbers/

# Numbers — sorteador de números

**caucode_** 💛 · projeto de estudo da trilha Rocketseat

Sorteador de números simples e rápido: você informa quantos números quer e o
intervalo (do mínimo ao máximo, com os dois incluídos), clica em **Sortear** e os
números aparecem na tela com uma animação de embaralhamento.

## Como usar

1. Abra o `index.html` no navegador (não precisa de servidor nem de instalação).
2. Preencha:
   - **Quantidade de números** — quantos números serão sorteados;
   - **Número mínimo** e **Número máximo** — o intervalo do sorteio, com os dois extremos incluídos;
   - **Não repetir números** — marcado por padrão; desmarque se quiser permitir números repetidos.
3. Clique em **Sortear**. Depois do primeiro sorteio, o botão **Sortear novamente**
   repete o sorteio com os mesmos ajustes.

Exemplo clássico: quantidade `6`, mínimo `1`, máximo `60`, sem repetição — um
sorteio estilo Mega-Sena.

## Validações

- A quantidade deve ser um número inteiro maior ou igual a 1.
- O número máximo deve ser maior que o mínimo.
- Sem repetição, a quantidade não pode passar da quantidade de números do
  intervalo (máximo − mínimo + 1).

Quando algo está inválido, o campo é destacado com uma mensagem de erro
(ícone ⚠ + texto) e o foco vai direto para ele.

## Acessibilidade

- Foco visível de 2px em amarelo em todos os elementos interativos.
- Alvos de toque de no mínimo 44px e texto base de 16px.
- Erros e sucesso anunciados via `aria-live` (ícone + texto, nunca só cor).
- Com `prefers-reduced-motion` ativado, a animação de embaralhar é pulada e o
  resultado aparece direto.

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, grade de espaçamento de 8px, mobile-first)
- JavaScript puro (sem frameworks), com as funções de sorteio separadas da
  interface para poderem ser testadas no Node

## Estrutura

```
numbers/
├── index.html   # estrutura da página
├── style.css    # identidade visual caucode_
├── script.js    # validações, sorteio e animação
└── README.md
```

## Identidade visual

Paleta da marca **caucode_** (modo escuro):

| Uso              | Cor       |
| ---------------- | --------- |
| Fundo            | `#1E2619` |
| Superfície/card  | `#2A3521` |
| Borda            | `#3D4D2E` |
| Amarelo assinatura | `#FFC93C` |
| Texto (creme)    | `#F6F1E3` |
| Verde suave      | `#A8C686` |

Tipografia Nunito (títulos e texto) e fonte mono nos números sorteados.

---

feito por **caucode_** · códigos, energético e vida real ☕
