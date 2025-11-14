// --- PASSO 1: Pegar os Elementos da Página (DOM) ---
// Precisamos ter certeza que o HTML foi carregado
document.addEventListener('DOMContentLoaded', () => {

    // --- PASSO 2: Variáveis de Contagem ---
    let tentativas = 0;
    let vitorias = 0;
    let derrotas = 0;

    // --- PASSO 3: Variáveis dos Elementos ---
    // Agora é seguro pegar os elementos, pois o HTML carregou
    const elTentativas = document.getElementById('tentativas');
    const elVitorias = document.getElementById('vitorias');
    const elDerrotas = document.getElementById('derrotas');
    const elStatus = document.getElementById('status-jogo');
    const elBtnReset = document.getElementById('btn-reset'); // NOVO ELEMENTO

    // --- PASSO 4: Definir as Funções ---
    // Estas são as funções que o WebSocket irá chamar

    function iniciarJogo() {
        if (!jogoAtivo) {
            tentativas++;
            elTentativas.innerText = tentativas;
        }
        jogoAtivo = true;
        elStatus.innerText = "Jogo em andamento... Cuidado!";
        elStatus.style.color = "#007bff";
    }

    function registrarVitoria() {
        if (!jogoAtivo) return; // Não faz nada se o jogo não estiver ativo
        vitorias++;
        elVitorias.innerText = vitorias;
        jogoAtivo = false;
        elStatus.innerText = "Parabéns, você ganhou!";
        elStatus.style.color = "#28a745";
    }

    function registrarDerrota() {
        if (!jogoAtivo) return; // Não faz nada se o jogo não estiver ativo
        derrotas++;
        elDerrotas.innerText = derrotas;
        jogoAtivo = false;
        elStatus.innerText = "Você perdeu! Pressione 'Início' para tentar de novo.";
        elStatus.style.color = "#dc3545";
    }

    // --- NOVA FUNÇÃO DE RESET ---
    function resetarEstatisticas() {
        // Zera as variáveis
        tentativas = 0;
        vitorias = 0;
        derrotas = 0;
        jogoAtivo = false;

        // Atualiza a tela (DOM)
        elTentativas.innerText = tentativas;
        elVitorias.innerText = vitorias;
        elDerrotas.innerText = derrotas;
        
        // Reseta a mensagem de status
        elStatus.innerText = "Placar zerado. Aguardando Arduino...";
        elStatus.style.color = "#555";
        
        console.log("Placar zerado pelo usuário.");
    }

    // --- PASSO 5: Variável de Estado ---
    // false = Jogo "travado" (esperando início)
    // true  = Jogo "ativo"
    let jogoAtivo = false;

    // --- PASSO 6: Conexão WebSocket (AGORA, NO FINAL) ---
    // ...
    const socket = new WebSocket('ws://localhost:8080');

    socket.onopen = () => {
        console.log('Conectado ao servidor WebSocket!');
        elStatus.innerText = "Aguardando Arduino..."; // Agora 'elStatus' existe!
        elStatus.style.color = "#555";
    };

    socket.onmessage = (event) => {
        const data = event.data;
        console.log('Mensagem recebida do servidor:', data);

        if (data.includes("INICIOU")) {
            iniciarJogo(); // Agora 'iniciarJogo' existe!
        } else if (data.includes("PERDEU")) {
            registrarDerrota(); // Agora 'registrarDerrota' existe!
        } else if (data.includes("GANHOU")) {
            registrarVitoria(); // 'registrarVitoria' também deve estar definida!
        }
    };

    socket.onerror = (error) => {
        console.error('Erro no WebSocket:', error);
        elStatus.innerText = "Servidor desconectado. Rode 'node server.js'!";
        elStatus.style.color = "#dc3545";
    };

    // --- PASSO 7: Event Listeners ---
    // Adiciona o listener para o novo botão de reset
    elBtnReset.addEventListener('click', resetarEstatisticas);

}); // Fim do 'DOMContentLoaded'