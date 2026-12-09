// --- Modal de detalhes na página de Produtos ---
const modal = document.getElementById('modal');
const fecharModal = document.getElementById('fecharModal');
const botoesDetalhe = document.querySelectorAll('[data-nome]');

botoesDetalhe.forEach((botao) => {
    botao.addEventListener('click', () => {
        document.getElementById('modalTitulo').textContent = botao.dataset.nome;
        document.getElementById('modalDescricao').textContent = botao.dataset.desc;
        document.getElementById('modalPreco').textContent = botao.dataset.preco;

        modal.classList.add('show-modal');
    });
});

if (fecharModal && modal) {
    fecharModal.addEventListener('click', () => {
        modal.classList.remove('show-modal');
    });

    // Fecha o modal ao clicar na área escura de fundo
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('show-modal');
        }
    });
}

// --- Envio do formulário na página de Contato ---
const formContato = document.getElementById('formContato');

if (formContato) {
    formContato.addEventListener('submit', (event) => {
        // Previne o recarregamento da página ao enviar
        event.preventDefault();

        const nome = document.getElementById('nome').value;
        const retorno = document.getElementById('retornoForm');

        retorno.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
        formContato.reset();
    });
}
