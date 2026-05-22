// ================================================================
// app.js - Arquivo JavaScript da Pizzaria Fatec
// Manipula o carrinho, calcula totais, atualiza DOM e controla o Modal
// ================================================================

// Estado global da aplicação
let carrinho = [];

// Seletores do Cardápio e do Carrinho
const botoes = document.querySelectorAll(".botao-pedir");
const listaCarrinho = document.getElementById("lista-carrinho");
const totalCarrinho = document.getElementById("total");
const btnFinalizar = document.getElementById("btn-finalizar");

// Seletores do Modal (Atividade 2)
const modal = document.getElementById("modal-pedido");
const btnFecharModal = document.getElementById("btn-fechar-modal");
const btnConfirmarPedido = document.getElementById("btn-confirmar-pedido");
const resumoItens = document.getElementById("resumo-itens");
const resumoQtd = document.getElementById("resumo-qtd");
const resumoTotal = document.getElementById("resumo-total");

// ================================================================
// Função: atualizarCarrinho()
// Atualiza visualmente a lista do carrinho na tela e soma o total.
// ================================================================
function atualizarCarrinho() {
  listaCarrinho.innerHTML = "";
  let soma = 0;

  carrinho.forEach((item) => {
    soma += item.preco;

    const li = document.createElement("li");
    li.classList.add("item-carrinho");

    const spanTexto = document.createElement("span");
    spanTexto.textContent = `${item.sabor} — R$ ${item.preco.toFixed(2).replace(".", ",")}`;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";
    botaoRemover.classList.add("botao-remover");
    botaoRemover.dataset.id = item.id;

    botaoRemover.addEventListener("click", function () {
      removerItem(item.id);
    });

    li.appendChild(spanTexto);
    li.appendChild(botaoRemover);
    listaCarrinho.appendChild(li);
  });

  totalCarrinho.textContent = `Total: R$ ${soma.toFixed(2).replace(".", ",")}`;
}

// ================================================================
// Função: removerItem(id)
// Remove o item correspondente ao id enviado.
// ================================================================
function removerItem(idParaRemover) {
  carrinho = carrinho.filter((item) => item.id !== idParaRemover);
  atualizarCarrinho();
}

// ================================================================
// Funções do Modal (Atividade 2)
// ================================================================

/**
 * Preenche os dados dinamicamente e exibe o modal na tela
 */
function abrirModal() {
  // Regra de validação: Se o carrinho estiver vazio, avisa o usuário e não abre
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio! Adicione pelo menos uma pizza.");
    return;
  }

  // Limpa o resumo de itens anterior
  resumoItens.innerHTML = "";
  let somaFinal = 0;

  // Percorre o carrinho para montar o resumo dinâmico
  carrinho.forEach((item) => {
    somaFinal += item.preco;

    const li = document.createElement("li");
    li.classList.add("item-resumo");
    li.innerHTML = `
            <span>🍕 ${item.sabor}</span>
            <strong>R$ ${item.preco.toFixed(2).replace(".", ",")}</strong>
        `;
    resumoItens.appendChild(li);
  });

  // Injeta a quantidade total e a soma final calculada nos elementos correspondentes
  resumoQtd.textContent = carrinho.length;
  resumoTotal.textContent = `R$ ${somaFinal.toFixed(2).replace(".", ",")}`;

  // Altera a propriedade de exibição do CSS de 'none' para 'flex' para exibir o modal sobre a tela
  modal.style.display = "flex";
}

/**
 * Oculta o modal da tela voltando a propriedade display para none
 */
function fecharModal() {
  modal.style.display = "none";
}

/**
 * Executa a ação de confirmação final do pedido
 */
function confirmarPedido() {
  alert(
    "Pedido confirmado com sucesso! Suas pizzas já estão sendo preparadas. 🍕🔥",
  );

  // Limpa o carrinho após a confirmação do pedido
  carrinho = [];
  atualizarCarrinho();
  fecharModal();
}

// ================================================================
// CONFIGURAÇÃO DOS EVENTOS (LISTENERS)
// ================================================================

// Ouvinte para os botões do cardápio "Pedir Agora"
botoes.forEach((botao) => {
  botao.addEventListener("click", function (event) {
    event.preventDefault();

    let sabor = this.dataset.sabor;
    let preco = Number(this.dataset.preco);

    let pedido = {
      id: Date.now() + Math.random(),
      sabor: sabor,
      preco: preco,
    };

    carrinho.push(pedido);
    atualizarCarrinho();
  });
});

// Ouvintes para o controle do Modal (Atividade 2)
btnFinalizar.addEventListener("click", abrirModal);
btnFecharModal.addEventListener("click", fecharModal);
btnConfirmarPedido.addEventListener("click", confirmarPedido);

// Permite fechar o modal também se o usuário clicar na área escura do overlay
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    fecharModal();
  }
});
