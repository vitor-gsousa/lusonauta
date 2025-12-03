// Mapa de normalizacao para caracteres acentuados
const accentMap = {
    'A': ['A', 'Á', 'À', 'Â', 'Ã'],
    'E': ['E', 'É', 'È', 'Ê'],
    'I': ['I', 'Í', 'Ì', 'Î'],
    'O': ['O', 'Ó', 'Ò', 'Ô', 'Õ'],
    'U': ['U', 'Ú', 'Ù', 'Û'],
    'C': ['C', 'Ç']
};

// Base de dados local de palavras (fallback se API falhar)
// Palavras verificadas do léxico português de Portugal
const palavrasLocal = [
    // Animais
    { palavra: 'GATO', categoria: 'Animais', dica: 'Felino doméstico' },
    { palavra: 'CACHORRO', categoria: 'Animais', dica: 'Canídeo doméstico' },
    { palavra: 'ELEFANTE', categoria: 'Animais', dica: 'Maior animal terrestre' },
    { palavra: 'LEAO', categoria: 'Animais', dica: 'Rei da selva' },
    { palavra: 'PINGUIM', categoria: 'Animais', dica: 'Ave que não voa' },
    { palavra: 'COELHO', categoria: 'Animais', dica: 'Lagomorfo comum' },
    { palavra: 'CORUJA', categoria: 'Animais', dica: 'Ave noturna' },
    { palavra: 'FORMIGA', categoria: 'Animais', dica: 'Inseto social' },
    { palavra: 'RATO', categoria: 'Animais', dica: 'Roedor pequeno' },
    { palavra: 'LOBO', categoria: 'Animais', dica: 'Canídeo selvagem' },
    
    // Frutas
    { palavra: 'MACA', categoria: 'Frutas', dica: 'Fruta vermelha ou verde' },
    { palavra: 'BANANA', categoria: 'Frutas', dica: 'Fruta amarela tropical' },
    { palavra: 'LARANJA', categoria: 'Frutas', dica: 'Fruta citrica alaranjada' },
    { palavra: 'MELANCIA', categoria: 'Frutas', dica: 'Fruta refrescante' },
    { palavra: 'MORANGO', categoria: 'Frutas', dica: 'Fruta vermelha pequena' },
    { palavra: 'UVA', categoria: 'Frutas', dica: 'Fruta em cacho' },
    { palavra: 'PERA', categoria: 'Frutas', dica: 'Fruta similar a maca' },
    { palavra: 'ABACAXI', categoria: 'Frutas', dica: 'Fruta tropical com coroa' },
    { palavra: 'LIMAO', categoria: 'Frutas', dica: 'Fruta acida amarela' },
    { palavra: 'AMORA', categoria: 'Frutas', dica: 'Pequeno fruto preto' },
    
    // Países
    { palavra: 'PORTUGAL', categoria: 'Paises', dica: 'Pais europeu' },
    { palavra: 'BRASIL', categoria: 'Paises', dica: 'Maior pais da America do Sul' },
    { palavra: 'ESPANHA', categoria: 'Paises', dica: 'Pais vizinho de Portugal' },
    { palavra: 'FRANCA', categoria: 'Paises', dica: 'Pais da Torre Eiffel' },
    { palavra: 'ITALIA', categoria: 'Paises', dica: 'Pais da Pizza' },
    { palavra: 'ALEMANHA', categoria: 'Paises', dica: 'Pais europeu' },
    { palavra: 'JAPAO', categoria: 'Paises', dica: 'Pais do sushi' },
    { palavra: 'AUSTRALIA', categoria: 'Paises', dica: 'Continente e pais' },
    { palavra: 'CANADA', categoria: 'Paises', dica: 'Pais norte americano' },
    { palavra: 'MEXICO', categoria: 'Paises', dica: 'Pais central americano' },
    
    // Cores
    { palavra: 'VERMELHO', categoria: 'Cores', dica: 'Cor do fogo' },
    { palavra: 'AZUL', categoria: 'Cores', dica: 'Cor do ceu' },
    { palavra: 'AMARELO', categoria: 'Cores', dica: 'Cor do sol' },
    { palavra: 'VERDE', categoria: 'Cores', dica: 'Cor da natureza' },
    { palavra: 'PRETO', categoria: 'Cores', dica: 'Cor oposta do branco' },
    { palavra: 'BRANCO', categoria: 'Cores', dica: 'Cor da neve' },
    { palavra: 'ROXO', categoria: 'Cores', dica: 'Mistura de vermelho e azul' },
    { palavra: 'ROSA', categoria: 'Cores', dica: 'Cor clara avermelhada' },
    
    // Desportos
    { palavra: 'FUTEBOL', categoria: 'Desportos', dica: 'Desporto mais popular' },
    { palavra: 'NATACAO', categoria: 'Desportos', dica: 'Desporto aquatico' },
    { palavra: 'BASQUETE', categoria: 'Desportos', dica: 'Desporto com cesto' },
    { palavra: 'TENIS', categoria: 'Desportos', dica: 'Desporto com raquete' },
    { palavra: 'CICLISMO', categoria: 'Desportos', dica: 'Desporto com bicicleta' },
    { palavra: 'XADREZ', categoria: 'Desportos', dica: 'Jogo de estrategia' },
    { palavra: 'GOLFE', categoria: 'Desportos', dica: 'Desporto com bola pequena' },
    
    // Objetos
    { palavra: 'LIVRO', categoria: 'Objetos', dica: 'Contem paginas e historias' },
    { palavra: 'TELEMOVEL', categoria: 'Objetos', dica: 'Aparelho de comunicacao' },
    { palavra: 'CADEIRA', categoria: 'Objetos', dica: 'Movel para sentar' },
    { palavra: 'JANELA', categoria: 'Objetos', dica: 'Abertura para luz' },
    { palavra: 'PORTA', categoria: 'Objetos', dica: 'Entrada de um lugar' },
    { palavra: 'RELOGIO', categoria: 'Objetos', dica: 'Marca o tempo' },
    { palavra: 'ESPELHO', categoria: 'Objetos', dica: 'Reflete a imagem' },
    { palavra: 'LAMPADA', categoria: 'Objetos', dica: 'Fonte de luz' },
    
    // Profissões
    { palavra: 'MEDICO', categoria: 'Profissoes', dica: 'Trata de doencas' },
    { palavra: 'PROFESSOR', categoria: 'Profissoes', dica: 'Ensina na escola' },
    { palavra: 'ENGENHEIRO', categoria: 'Profissoes', dica: 'Constroi estruturas' },
    { palavra: 'ADVOGADO', categoria: 'Profissoes', dica: 'Trabalha com lei' },
    { palavra: 'ARTISTA', categoria: 'Profissoes', dica: 'Cria obras de arte' },
    { palavra: 'PILOTO', categoria: 'Profissoes', dica: 'Conduz aviao' },
    { palavra: 'COZINHEIRO', categoria: 'Profissoes', dica: 'Prepara comida' },
    { palavra: 'DENTISTA', categoria: 'Profissoes', dica: 'Trata dos dentes' }
];

const hangmanStages = [
    '🎭',
    '😕',
    '😟',
    '😠',
    '😵',
    '☠️',
    '💀'
];

let gameState = {
    word: null,
    wordObj: null,
    displayWord: [],
    guessedLetters: [],
    wrongGuesses: [],
    attempts: 6,
    gameOver: false,
    won: false,
    hintsUsed: 0,
    maxHints: 2
};

// Normalizar palavra removendo acentos
function normalizarPalavra(palavra) {
    const mapa = {
        'á': 'a', 'à': 'a', 'â': 'a', 'ã': 'a', 'ä': 'a',
        'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e',
        'í': 'i', 'ì': 'i', 'î': 'i', 'ï': 'i',
        'ó': 'o', 'ò': 'o', 'ô': 'o', 'õ': 'o', 'ö': 'o',
        'ú': 'u', 'ù': 'u', 'û': 'u', 'ü': 'u',
        'ç': 'c'
    };
    
    return palavra
        .toLowerCase()
        .split('')
        .map(char => mapa[char] || char)
        .join('')
        .toUpperCase();
}

// Verificar se tem números
function temNumeros(texto) {
    return /\d/.test(texto);
}

// Classificar a palavra em categoria
function classificarPalavra(palavra) {
    const categorias = {
        'animal': 'Animais',
        'fruta': 'Frutas',
        'pais': 'Paises',
        'cor': 'Cores',
        'desporto': 'Desportos',
        'objeto': 'Objetos',
        'profissao': 'Profissoes'
    };
    
    const palavraBaixa = palavra.toLowerCase();
    for (let chave in categorias) {
        if (palavraBaixa.includes(chave)) {
            return categorias[chave];
        }
    }
    
    return 'Diversos';
}

// Função para buscar uma palavra aleatória do Dicionário Aberto
async function buscarPalavraOnline() {
    try {
        // Buscar palavra aleatória do Dicionário Aberto
        const response = await fetch('https://api.dicionario-aberto.net/random');
        const data = await response.json();
        
        if (data && data.word) {
            const palavra = data.word;
            
            // Normalizar a palavra
            const palavraNormalizada = normalizarPalavra(palavra);
            
            // Validar se é uma palavra apropriada (4-15 letras, apenas letras)
            if (/^[A-Z]{4,15}$/.test(palavraNormalizada) && !temNumeros(palavra)) {
                // Extrair informações do XML
                let dica = 'Palavra do dicionário português';
                let categoria = 'Diversos';
                
                if (data.xml) {
                    // Extrair classe gramatical (gramGrp)
                    const gramMatch = data.xml.match(/<gramGrp>(.*?)<\/gramGrp>/);
                    const gramGrp = gramMatch ? gramMatch[1].trim() : '';
                    
                    // Extrair definição (def)
                    const defMatch = data.xml.match(/<def>(.*?)<\/def>/);
                    const definicao = defMatch ? defMatch[1].trim() : '';
                    
                    // Extrair etimologia (etym)
                    const etymMatch = data.xml.match(/<etym[^>]*>(.*?)<\/etym>/);
                    const etimologia = etymMatch ? etymMatch[1].trim() : '';
                    
                    // Extrair uso/domínio (usg)
                    const usgMatch = data.xml.match(/<usg[^>]*>(.*?)<\/usg>/);
                    const uso = usgMatch ? usgMatch[1].trim() : '';
                    
                    // Montar dica com informações disponíveis
                    let dicaCompleta = [];
                    
                    if (gramGrp) dicaCompleta.push(`[${gramGrp}]`);
                    if (definicao) dicaCompleta.push(definicao.substring(0, 60)); // Primeiros 60 caracteres
                    if (uso) dicaCompleta.push(`(${uso})`);
                    if (etimologia) dicaCompleta.push(`Origem: ${etimologia.substring(0, 40)}`);
                    
                    dica = dicaCompleta.length > 0 ? dicaCompleta.join(' ') : dica;
                    
                    // Classificar categoria automaticamente
                    categoria = classificarPalavra(palavra);
                }
                
                return {
                    palavra: palavraNormalizada,
                    categoria: categoria,
                    dica: dica
                };
            }
        }
    } catch (error) {
        console.log('Erro ao buscar do Dicionário Aberto (usando fallback):', error);
    }
    
    // Se falhar, retorna null para usar fallback local
    return null;
}

async function initGame() {
    // Tentar buscar palavra online da API (com retry)
    let palavraObj = null;
    let tentativas = 0;
    const maxTentativas = 5;
    
    // Tentar até 5 vezes encontrar uma palavra válida
    while (!palavraObj && tentativas < maxTentativas) {
        palavraObj = await buscarPalavraOnline();
        tentativas++;
    }
    
    // Se falhar todas as tentativas, usar fallback local
    if (!palavraObj) {
        console.log('API indisponível. Usando base de dados local como fallback.');
        palavraObj = palavrasLocal[Math.floor(Math.random() * palavrasLocal.length)];
    }
    
    gameState.wordObj = palavraObj;
    gameState.word = palavraObj.palavra;
    gameState.displayWord = Array(gameState.word.length).fill('_');
    gameState.guessedLetters = [];
    gameState.wrongGuesses = [];
    gameState.attempts = 6;
    gameState.gameOver = false;
    gameState.won = false;
    gameState.hintsUsed = 0;

    renderGame();
    createAlphabet();
}

function createAlphabet() {
    const alphabetContainer = document.getElementById('alphabet');
    alphabetContainer.innerHTML = '';
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    for (let letter of alphabet) {
        const button = document.createElement('button');
        button.className = 'letter-btn';
        button.textContent = letter;
        button.onclick = () => guessLetter(letter, button);
        alphabetContainer.appendChild(button);
    }
}

function guessLetter(letter, button) {
    if (gameState.gameOver || gameState.won || gameState.guessedLetters.includes(letter)) {
        return;
    }

    button.disabled = true;
    gameState.guessedLetters.push(letter);

    // Obter todas as letras que esta letra representa (com e sem acentos)
    const lettersToCheck = accentMap[letter] || [letter];

    // Verificar se a letra (ou suas variações com acento) existe na palavra
    let found = false;
    for (let i = 0; i < gameState.word.length; i++) {
        if (lettersToCheck.includes(gameState.word[i])) {
            gameState.displayWord[i] = gameState.word[i];
            found = true;
        }
    }

    if (found) {
        checkWin();
    } else {
        // Letra errada
        gameState.wrongGuesses.push(letter);
        gameState.attempts--;
        
        if (gameState.attempts <= 0) {
            gameState.gameOver = true;
        }
    }

    renderGame();
}

function checkWin() {
    if (!gameState.displayWord.includes('_')) {
        gameState.won = true;
        gameState.gameOver = true;
    }
}

function useHint() {
    if (gameState.hintsUsed >= gameState.maxHints || gameState.gameOver || gameState.won) {
        return;
    }

    gameState.hintsUsed++;
    const hintText = `Dica: ${gameState.wordObj.dica}`;
    document.getElementById('hintDisplay').textContent = hintText;
    
    document.getElementById('hintBtn').disabled = gameState.hintsUsed >= gameState.maxHints;
}

function renderGame() {
    // Atualizar display da palavra
    const wordDisplayElement = document.getElementById('wordDisplay');
    wordDisplayElement.textContent = gameState.displayWord.join(' ');
    
    // Ajustar tamanho da fonte baseado no comprimento da palavra
    adjustFontSize(wordDisplayElement);

    // Atualizar estágio do enforcado
    const stage = Math.min(6 - gameState.attempts, 6);
    document.getElementById('hangmanStage').textContent = hangmanStages[stage];

    // Atualizar tentativas restantes
    document.getElementById('attemptsLeft').textContent = gameState.attempts;

    // Atualizar categoria
    document.getElementById('category').textContent = gameState.wordObj.categoria;

    // Atualizar letras adivinhadas
    const guessedDisplay = gameState.guessedLetters.length > 0 ? 
        gameState.guessedLetters.join(', ') : '-';
    document.getElementById('guessedLetters').textContent = guessedDisplay;

    // Atualizar mensagem
    const messageDiv = document.getElementById('message');
    if (gameState.won) {
        messageDiv.textContent = '🎉 Parabéns! Você ganhou!';
        messageDiv.className = 'message win';
        disableAllButtons();
    } else if (gameState.gameOver) {
        messageDiv.textContent = `💀 Game Over! A palavra era: ${gameState.wordObj.palavra}`;
        messageDiv.className = 'message lose';
        disableAllButtons();
    } else {
        messageDiv.textContent = '';
        messageDiv.className = 'message playing';
    }

    // Atualizar botão de dica
    const hintBtn = document.getElementById('hintBtn');
    hintBtn.disabled = gameState.hintsUsed >= gameState.maxHints || gameState.gameOver || gameState.won;
}

// Ajustar o tamanho da fonte dinamicamente
function adjustFontSize(element) {
    const textLength = element.textContent.length;
    let fontSize;
    
    // Ajustar o tamanho da fonte com base no comprimento da palavra
    if (textLength <= 10) {
        fontSize = '2.5em'; // Palavras curtas
    } else if (textLength <= 20) {
        fontSize = '2em'; // Palavras médias
    } else if (textLength <= 30) {
        fontSize = '1.5em'; // Palavras longas
    } else {
        fontSize = '1.2em'; // Palavras muito longas
    }
    
    element.style.fontSize = fontSize;
}

function disableAllButtons() {
    const buttons = document.querySelectorAll('.letter-btn');
    buttons.forEach(btn => btn.disabled = true);
}

// Iniciar o jogo
window.addEventListener('DOMContentLoaded', initGame);

// Funções de Modal
function openGameModal() {
    const modal = document.getElementById('gameModal');
    modal.classList.add('show');
    initGame();
}

function closeGameModal() {
    const modal = document.getElementById('gameModal');
    modal.classList.remove('show');
}

// Fechar modal ao clicar fora dele
window.addEventListener('click', function(event) {
    const modal = document.getElementById('gameModal');
    if (event.target === modal) {
        closeGameModal();
    }
});

// Fechar modal ao pressionar ESC
window.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeGameModal();
    }
});
