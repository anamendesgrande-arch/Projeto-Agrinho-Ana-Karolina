// Aguarda o carregamento completo da estrutura da página
document.addEventListener('DOMContentLoaded', () => {
    
    const btnCompromisso = document.getElementById('btn-compromisso');
    const mensagemSucesso = document.getElementById('mensagem-sucesso');

    // Adiciona o evento de clique ao botão
    btnCompromisso.addEventListener('click', () => {
        // Exibe a mensagem de sucesso removendo a classe CSS utilitária 'hidden'
        mensagemSucesso.classList.remove('hidden');
        
        // Desabilita o botão após o clique para sinalizar a ação concluída
        btnCompromisso.disabled = true;
        btnCompromisso.textContent = "Compromisso Registrado!";
        btnCompromisso.style.backgroundColor = "#cccccc";
        btnCompromisso.style.color = "#666666";
        btnCompromisso.style.cursor = "default";
    });

});