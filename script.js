const totalCasas = 100;
let playerPos = 0;
let score = 0;
let canDraw = false;

const cartasComuns = [
    { q: "Um amigo está falando algo que você não gosta. O que fazer?", opts: ["Dizer 'isso é chato' e sair", "Ouvir um pouco e depois mudar de assunto", "Gritar para ele parar"], correct: 1, prize: 20 },
    { q: "Você quer usar o computador, mas seu colega já está lá.", opts: ["Perguntar quanto tempo ele ainda vai usar", "Empurrar ele da cadeira", "Desligar o computador"], correct: 0, prize: 20 },
    { q: "Alguém te deu um presente que você já tinha.", opts: ["Dizer 'já tenho esse'", "Agradecer e sorrir", "Jogar o presente fora"], correct: 1, prize: 20 },
    { q: "A professora explicou algo e você não entendeu.", opts: ["Ficar em silêncio e não fazer nada", "Levantar a mão e pedir ajuda", "Bater na mesa"], correct: 1, prize: 20 },
    { q: "Você esbarrou em alguém sem querer.", opts: ["Pedir desculpas educadamente", "Sair correndo", "Falar que a culpa foi da pessoa"], correct: 0, prize: 20 },
    { q: "O barulho da sala está incomodando seus ouvidos.", opts: ["Começar a gritar também", "Pedir para usar fones ou sair um pouco", "Quebrar algo para pararem"], correct: 1, prize: 20 },
    { q: "Seu amigo está muito feliz contando uma história.", opts: ["Interromper para falar de você", "Ouvir e fazer uma pergunta sobre a história", "Ignorar e olhar o celular"], correct: 1, prize: 20 },
    { q: "Você ganhou uma competição na escola.", opts: ["Ficar rindo de quem perdeu", "Dizer 'bom jogo' para os outros", "Dizer que você é o melhor de todos"], correct: 1, prize: 20 }
];

const cartasDificeis = [
    { q: "🚨 IMPECÍLIO: O passeio foi cancelado por causa da chuva!", opts: ["Ter uma crise de raiva", "Aceitar e sugerir uma brincadeira dentro de casa", "Ficar sem falar com ninguém o dia todo"], correct: 1, prize: 80 },
    { q: "🚨 IMPECÍLIO: Alguém sentou no lugar que você sempre senta.", opts: ["Gritar 'SAI DAÍ!'", "Procurar outro lugar livre para sentar hoje", "Empurrar a pessoa no chão"], correct: 1, prize: 80 },
    { q: "🚨 IMPECÍLIO: Você perdeu seu brinquedo favorito.", opts: ["Respirar fundo e pedir ajuda para procurar", "Bater em si mesmo de frustração", "Quebrar os outros brinquedos"], correct: 0, prize: 80 },
    { q: "🚨 IMPECÍLIO: O barulho do liquidificador está muito alto.", opts: ["Sair de perto ou usar protetor de ouvido", "Chutar a pessoa que está cozinhando", "Gritar o mais alto possível"], correct: 0, prize: 80 },
    { q: "🚨 IMPECÍLIO: Mudaram a rotina e hoje não terá aula de artes.", opts: ["Aceitar que mudanças acontecem e fazer outra atividade", "Recusar-se a fazer qualquer coisa", "Chorar até a aula voltar"], correct: 0, prize: 80 }
];

function initBoard() {
    const path = document.getElementById('game-path');
    for (let i = 0; i < totalCasas; i++) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.style.setProperty('--i', i);
        
        // Circuito Dinâmico
        const row = Math.floor(i / 10);
        let x = (row % 2 === 0) ? (i % 10) * 140 : (9 - (i % 10)) * 140;
        const y = row * 150 + (Math.sin(i) * 20);
        const rot = Math.random() * 10 - 5;
        
        tile.style.setProperty('--rot', `${rot}deg`);
        tile.style.left = `${x + 50}px`;
        tile.style.top = `${y + 50}px`;
        tile.id = `tile-${i}`;
        
        if (i % 8 === 0 && i !== 0) {
            tile.classList.add('obs');
            tile.innerHTML = "🔥";
        } else {
            tile.innerText = i === 0 ? "🏁" : i;
        }
        path.appendChild(tile);
    }
    updatePos();
}

function rollDice() {
    if (canDraw) return;
    const roll = Math.floor(Math.random() * 6) + 1;
    document.getElementById('dice-display').innerText = roll;
    
    playerPos = Math.min(totalCasas - 1, playerPos + roll);
    updatePos();

    canDraw = true;
    document.getElementById('roll-btn').disabled = true;
    const isObs = document.getElementById(`tile-${playerPos}`).classList.contains('obs');
    document.getElementById(isObs ? 'draw-hard' : 'draw-normal').disabled = false;
}

function drawCard(isHard) {
    const deck = isHard ? cartasDificeis : cartasComuns;
    const card = deck[Math.floor(Math.random() * deck.length)];
    
    document.getElementById('card-header').innerText = isHard ? "🔥 SUPER DESAFIO" : "📘 SITUAÇÃO SOCIAL";
    document.getElementById('card-body').style.borderColor = isHard ? "var(--warning)" : "var(--primary)";
    document.getElementById('question-text').innerText = card.q;
    
    const box = document.getElementById('options-box');
    box.innerHTML = '';

    card.opts.forEach((opt, idx) => {
        const b = document.createElement('button');
        b.className = 'opt-btn';
        b.innerText = opt;
        b.onclick = () => {
            if (idx === card.correct) {
                score += card.prize;
                alert("✨ Brilhante! Você agiu muito bem.");
            } else {
                playerPos = Math.max(0, playerPos - 4);
                alert("❌ Ops! Essa escolha pode causar confusão. Volte 4 casas.");
                updatePos();
            }
            closeModal();
        };
        box.appendChild(b);
    });
    document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
    canDraw = false;
    document.getElementById('roll-btn').disabled = false;
    document.getElementById('draw-normal').disabled = true;
    document.getElementById('draw-hard').disabled = true;
    document.getElementById('stars').innerText = score;
}

function updatePos() {
    const t = document.getElementById(`tile-${playerPos}`);
    const p = document.getElementById('player');
    p.style.left = t.style.left;
    p.style.top = (parseInt(t.style.top) - 15) + 'px';
    document.getElementById('current-step').innerText = playerPos;
    t.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

window.onload = initBoard;
