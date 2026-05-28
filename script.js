// Selecionando os elementos do HTML que vamos usar
const formulario = document.getElementById('formularioVaga');
const resultadoDiv = document.getElementById('resultado');

// Escutando o momento em que o usuário clica no botão de enviar (submit)
formulario.addEventListener('submit', function(event) {
    // Evita que a página recarregue ao enviar o formulário
    event.preventDefault();
// Comentário esquecido
    // Capturando os valores dos inputs e convertendo para os tipos corretos
    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    // Substitui vírgula por ponto caso o usuário digite "1,75" em vez de "1.75"
    const altura = parseFloat(document.getElementById('altura').value.replace(',', '.'));

    // Resetando as classes de estilo do resultado anterior
    resultadoDiv.className = '';

    // Aplicando o critério: Altura >= 1.70 E Idade >= 18
    if (altura >= 1.70 && idade >= 18) {
        // Se atendeu aos critérios
        resultadoDiv.textContent = `Olá, ${nome}! Parabéns! Você pode prosseguir no processo para a vaga!`;
        resultadoDiv.classList.add('sucesso');
    } else {
        // Se NÃO atendeu aos critérios
        resultadoDiv.textContent = `Infelizmente você não é apto à vaga.`;
        resultadoDiv.classList.add('erro');
    }
});