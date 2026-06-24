
class Dino {
    constructor() {
        this.x = 50;
        this.y = 150;
        this.largura = 40;
        this.altura = 40;
        this.velocidadeY = 0;
        this.pulando = false;
        this.passo = 0;
    }

    pular() {
        if (!this.pulando) {
            this.velocidadeY = -12;
            this.pulando = true;
        }
    }

    atualizar() {
        this.y += this.velocidadeY;
        this.velocidadeY += 0.8;

        if (this.y >= 150) {
            this.y = 150;
            this.pulando = false;
        }

        this.passo = (this.passo + 1) % 10;
    }

    desenhar(ctx) {
        const x = this.x;
        const y = this.y;
        const w = this.largura;
        const h = this.altura;

        // Corpo
        ctx.fillStyle = "#7CB518";
        ctx.beginPath();
        ctx.ellipse(x + w/2, y + h/2, w/2.2, h/2.2, 0, 0, Math.PI*2);
        ctx.fill();

        // Barriga
        ctx.fillStyle = "#A8E65C";
        ctx.beginPath();
        ctx.ellipse(x + w/2, y + h/1.7, w/2.8, h/2.8, 0, 0, Math.PI*2);
        ctx.fill();

        // Cabeça
        ctx.fillStyle = "#7CB518";
        ctx.beginPath();
        ctx.ellipse(x + w - 8, y + h/3, w/3, w/3, 0, 0, Math.PI*2);
        ctx.fill();

        // Olhos
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(x + w - 12, y + h/3 - 3, 5, 0, Math.PI*2);
        ctx.fill();
        ctx.fillStyle = "#2C3E50";
        ctx.beginPath();
        ctx.arc(x + w - 11, y + h/3 - 3, 2.5, 0, Math.PI*2);
        ctx.fill();
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(x + w - 13, y + h/3 - 4, 1, 0, Math.PI*2);
        ctx.fill();

        // Sobrancelhas
        ctx.beginPath();
        ctx.moveTo(x + w - 16, y + h/3 - 7);
        ctx.quadraticCurveTo(x + w - 12, y + h/3 - 9, x + w - 8, y + h/3 - 7);
        ctx.stroke();

        // Boca sorrindo
        ctx.beginPath();
        ctx.arc(x + w - 8, y + h/3, 3, 0.1, Math.PI - 0.1);
        ctx.stroke();

        // Bochecha
        ctx.fillStyle = "#FFB7B2";
        ctx.beginPath();
        ctx.arc(x + w - 5, y + h/3, 2, 0, Math.PI*2);
        ctx.fill();

        // Pernas com animação
        const passoOffset = Math.sin(this.passo * Math.PI / 5) * 6;
        ctx.fillStyle = "#5A8F24";
        ctx.fillRect(x + w/4, y + h - 8, 7, 10);
        ctx.fillRect(x + w - w/3 + passoOffset, y + h - 8, 7, 10);
        ctx.fillRect(x + w/3 - passoOffset/2, y + h - 9, 7, 10);

        // Cauda
        ctx.beginPath();
        ctx.moveTo(x + 8, y + h/2 + 5);
        ctx.quadraticCurveTo(x + 2, y + h/2 + 10, x + 6, y + h/2 + 15);
        ctx.fill();
        
        // Crista
        ctx.fillStyle = "#F4D03F";
        ctx.beginPath();
        ctx.moveTo(x + w - 6, y + h/3 - 9);
        ctx.lineTo(x + w - 3, y + h/3 - 15);
        ctx.lineTo(x + w, y + h/3 - 9);
        ctx.fill();
    }
}

class Obstaculo {
    constructor() {
        this.x = 600;
        this.y = 155;
        this.largura = 20;
        this.altura = 35;
        this.velocidade = 5;
        this.frame = 0;
        this.tiroAnim = 0;  // controla o flash do tiro
    }

    atualizar() {
        this.x -= this.velocidade;
        this.frame = (this.frame + 0.2) % 2;
        if (this.tiroAnim > 0) this.tiroAnim -= 0.2;
        else if (Math.random() < 0.02) this.tiroAnim = 1; // tiro aleatório
    }

    desenhar(ctx) {
        const x = this.x;
        const y = this.y;
        const w = this.largura;
        const h = this.altura;

        // Cabeça
        ctx.fillStyle = "#FFCC99";
        ctx.beginPath();
        ctx.arc(x + w/2, y + 5, 6, 0, Math.PI*2);
        ctx.fill();

        // Corpo
        ctx.fillStyle = "#8B0000"; // camisa vermelha de "inimigo"
        ctx.fillRect(x + w/3, y + 11, w/2.5, h/2);

        // Braço atirando (esticado para frente)
        ctx.fillStyle = "#FFCC99";
        ctx.fillRect(x + w - 5, y + 15, 12, 5); // braço estendido
        
        // Arma (simples retângulo)
        ctx.fillStyle = "#333";
        ctx.fillRect(x + w + 2, y + 14, 10, 4);
        
        // Flash do tiro (amarelo)
        if (this.tiroAnim > 0) {
            ctx.fillStyle = `rgba(255, 200, 0, ${this.tiroAnim})`;
            ctx.beginPath();
            ctx.arc(x + w + 12, y + 16, 6, 0, Math.PI*2);
            ctx.fill();
            ctx.fillStyle = "orange";
            ctx.beginPath();
            ctx.arc(x + w + 14, y + 16, 3, 0, Math.PI*2);
            ctx.fill();
        }

        // Outro braço (normal)
        ctx.fillStyle = "#FFCC99";
        ctx.fillRect(x + w/4, y + 15, 8, 4);
        
        // Pernas correndo
        ctx.fillStyle = "#664422";
        const pernaOffset = Math.sin(this.frame * Math.PI) * 6;
        ctx.fillRect(x + w/4, y + h - 12, 5, 12);
        ctx.fillRect(x + w - w/4, y + h - 12, 5, 12);
        ctx.fillRect(x + w/3 + pernaOffset, y + h - 8, 5, 10);
        ctx.fillRect(x + w - w/3 - pernaOffset, y + h - 8, 5, 10);

        // Rosto malvado (sobrancelhas angulares)
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(x + w/2 - 3, y + 3, 1.5, 0, Math.PI*2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + w/2 + 3, y + 3, 1.5, 0, Math.PI*2);
        ctx.fill();
        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(x + w/2 - 3, y + 3, 0.8, 0, Math.PI*2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + w/2 + 3, y + 3, 0.8, 0, Math.PI*2);
        ctx.fill();
        // Sobrancelhas zangadas
        ctx.beginPath();
        ctx.moveTo(x + w/2 - 6, y);
        ctx.lineTo(x + w/2 - 2, y + 2);
        ctx.lineTo(x + w/2 - 4, y + 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + w/2 + 6, y);
        ctx.lineTo(x + w/2 + 2, y + 2);
        ctx.lineTo(x + w/2 + 4, y + 2);
        ctx.fill();
        // Boca de raiva
        ctx.beginPath();
        ctx.arc(x + w/2, y + 7, 2, 0, Math.PI);
        ctx.stroke();
    }
}

class Jogo {
    constructor() {
        this.canvas = document.getElementById("jogo");
        this.ctx = this.canvas.getContext("2d");
        this.dino = new Dino();
        this.obstaculos = [];
        this.rodando = true;

        document.addEventListener("keydown", (e) => {
            if (e.code === "Space") {
                this.dino.pular();
            }
        });
    }

    iniciar() {
        setInterval(() => {
            if (this.rodando) {
                this.obstaculos.push(new Obstaculo());
            }
        }, 2000);

        this.loop();
    }

    loop() {
        if (!this.rodando) return;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Chão
        this.ctx.fillStyle = "#654321";
        this.ctx.fillRect(0, 190, this.canvas.width, 10);

        this.dino.atualizar();
        this.dino.desenhar(this.ctx);

        for (let i = 0; i < this.obstaculos.length; i++) {
            const obs = this.obstaculos[i];
            obs.atualizar();
            obs.desenhar(this.ctx);

            if (this.colidiu(this.dino, obs)) {
                this.rodando = false;
                alert("Game Over! Você foi baleado! 😵 Recarregue para jogar de novo.");
                return;
            }

            if (obs.x + obs.largura < 0) {
                this.obstaculos.splice(i, 1);
                i--;
            }
        }

        requestAnimationFrame(() => this.loop());
    }

    colidiu(a, b) {
        return (
            a.x < b.x + b.largura &&
            a.x + a.largura > b.x &&
            a.y < b.y + b.altura &&
            a.y + a.altura > b.y
        );
    }
}

const jogo = new Jogo();
jogo.iniciar();
