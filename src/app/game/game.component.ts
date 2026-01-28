import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss']
})
export class GameComponent implements OnInit {

  // === CONTROLE DO BONECO ===
  angle: number = 0;
  speed: number = 2;
  rotating: boolean = false;

  // === PONTUAÇÃO ===
  score: number = 0;
  clicks: number = 0;

  // === JOGO ===
  gameOver: boolean = false;
  lastClickTime: number = 0;
  timer: any;

  // === JOGADOR ===
  playerName: string = '';
  lastPlayer: string = '';
  lastScore: number = 0;

  ngOnInit(): void {
    this.loadLastScore();
    this.startGameLoop();
  }

  // Escuta a tecla ESPAÇO
  @HostListener('window:keydown.space', ['$event'])
  onSpacePress(event: KeyboardEvent) {
    event.preventDefault();

    if (this.gameOver || !this.playerName) return;

    this.rotating = true;
    this.lastClickTime = Date.now();

    this.score++;
    this.clicks++;

    // A cada 10 cliques aumenta a velocidade
    if (this.clicks % 10 === 0) {
      this.speed += 1;
    }
  }

  // Loop principal do jogo
  startGameLoop() {
    this.timer = setInterval(() => {
      if (this.rotating) {
        this.angle += this.speed;
      }

      // Se ficar 1 segundo sem clicar → GAME OVER
      if (this.rotating && Date.now() - this.lastClickTime > 1000) {
        this.endGame();
      }
    }, 16); // ~60fps
  }

  endGame() {
    this.gameOver = true;
    this.rotating = false;

    this.saveLastScore();
  }

  restartGame() {
    this.angle = 0;
    this.speed = 2;
    this.score = 0;
    this.clicks = 0;
    this.gameOver = false;
    this.rotating = false;
    this.lastClickTime = 0;
  }

  saveLastScore() {
    this.lastPlayer = this.playerName;
    this.lastScore = this.score;

    localStorage.setItem(
      'lastGame',
      JSON.stringify({
        name: this.lastPlayer,
        score: this.lastScore
      })
    );
  }

  loadLastScore() {
    const data = localStorage.getItem('lastGame');
    if (data) {
      const parsed = JSON.parse(data);
      this.lastPlayer = parsed.name;
      this.lastScore = parsed.score;
    }
  }
}
