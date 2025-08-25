document.addEventListener('DOMContentLoaded', () => {

    const botao = document.getElementById('botao-principal');
    const body = document.querySelector('body');
    const foto = document.querySelector('img[alt="Minha foto"]');
    const listaDeFotos = ["Caio.jpg", "Caio2.jpg", "Caio3.jpg", "Caio4.jpg", "Caio5.jpg"];
    const contadorElemento = document.querySelector('.contador');
    const tituloHobbies = document.getElementById('hobbies-titulo');
    const listaHobbies = document.getElementById('lista-hobbies');
    const audioPlayer = document.getElementById('player-musica');
    const botaoMusica = document.getElementById('botao-musica');
    const volumeMusica = document.getElementById('volume-musica');
    const yepieSound = document.getElementById('yepie-sound');

    const canvas = document.getElementById('visualizador-audio');
    const canvasContext = canvas.getContext('2d');

    canvas.width = foto.offsetWidth;
    canvas.height = foto.offsetHeight;

    let indiceFotoAtual = 0;
    let contagemCliques = 0;
    let r1 = 255;
    let g1 = 0;
    let b1 = 0;
    let fase1 = 0;
    let r2 = 0;
    let g2 = 255;
    let b2 = 0;
    let fase2 = 1;

    function mudarFoto() {
        indiceFotoAtual = indiceFotoAtual + 1;
        if (indiceFotoAtual >= listaDeFotos.length) {
            indiceFotoAtual = 0;
        }
        foto.src = listaDeFotos[indiceFotoAtual];
    }

    function atualizadorContador() {
        contagemCliques = contagemCliques + 1;
        contadorElemento.textContent = contagemCliques;
    }

    function animarDegrade() {
        if (fase1 === 0) { g1++; if (g1 >= 255) fase1 = 1; }
        else if (fase1 === 1) { r1--; if (r1 <= 0) fase1 = 2; }
        else if (fase1 === 2) { b1++; if (b1 >= 255) fase1 = 3; }
        else if (fase1 === 3) { g1--; if (g1 <= 0) fase1 = 4; }
        else if (fase1 === 4) { r1++; if (r1 >= 255) fase1 = 5; }
        else if (fase1 === 5) { b1--; if (b1 <= 0) fase1 = 0; }
        if (fase2 === 0) { g2++; if (g2 >= 255) fase2 = 1; }
        else if (fase2 === 1) { r2--; if (r2 <= 0) fase2 = 2; }
        else if (fase2 === 2) { b2++; if (b2 >= 255) fase2 = 3; }
        else if (fase2 === 3) { g2--; if (g2 <= 0) fase2 = 4; }
        else if (fase2 === 4) { r2++; if (r2 >= 255) fase2 = 5; }
        else if (fase2 === 5) { b2--; if (b2 <= 0) fase2 = 0; }
        body.style.background = `linear-gradient(to right, rgb(${r1}, ${g1}, ${b1}), rgb(${r2}, ${g2}, ${b2}))`;
    }

    function dispararEfeitos() {
        yepieSound.play();
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
        botao.textContent = "Parabéns, você clicou!";
    }

    const audioContext = new AudioContext();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaElementSource(audioPlayer);
    source.connect(analyser);
    analyser.connect(audioContext.destination);

    function analisarAudio() {
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(dataArray);

        canvasContext.clearRect(0, 0, canvas.width, canvas.height);

        const barWidth = (canvas.width / dataArray.length) * 2.5;
        let barHeight;
        let x = 0;

        for (let i = 0; i < dataArray.length; i++) {
            barHeight = dataArray[i];
            canvasContext.fillStyle = 'rgb(' + (barHeight + 100) + ',50,50)';
            canvasContext.fillRect(x, canvas.height - barHeight / 2, barWidth, barHeight / 2);
            x += barWidth + 1;
        }

        requestAnimationFrame(analisarAudio);
    }
    
    foto.addEventListener('click', () => {
        mudarFoto();
        atualizadorContador();
        document.querySelector('.foto-container').classList.add('clicado');
        setTimeout(() => {
            document.querySelector('.foto-container').classList.remove('clicado');
        }, 500);
    });

    botao.addEventListener('click', dispararEfeitos);

    tituloHobbies.addEventListener('click', () => {
        listaHobbies.classList.toggle('visivel');
    });

    audioPlayer.addEventListener('play', () => {
        analisarAudio();
    });

    botaoMusica.addEventListener('click', () => {
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }
        audioPlayer.play();
    });
    
    volumeMusica.addEventListener('input', () => {
        audioPlayer.volume = volumeMusica.value;
    });

    setInterval(animarDegrade, 20);
});