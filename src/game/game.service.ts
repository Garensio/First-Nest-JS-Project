import { Injectable } from '@nestjs/common';

@Injectable()
export class GameService {
    private randomNumber: number;
    private difficulty: string = 'easy';
    private range = { easy: 10, medium: 50, hard: 100 };

    //Установка сложности игры
    setDifficulty(difficulty: string): string {
        if (!this.range[difficulty]) {
            return `Неверная сложность! Доступны следующие варианты:
            ${Object.keys(this.range).join(', ')}`;
        }
        this.difficulty = difficulty;
        return `Сложность установлена на ${difficulty}`;
    }


    //Начало новой игры
    startNewGame(): string {
        const maxRange = this.range[this.difficulty];
        this.randomNumber = Math.floor(Math.random() * maxRange) + 1;
        return `Новая игра началась! Сложность: ${this.difficulty},
         диапазон: 1-${maxRange}`;
    }


    //Угадайте число
    guessNumber(guess: number): string {
        if (guess < this.randomNumber) {
            return 'Меньше!';
        } else if (guess > this.randomNumber) {
            return 'Больше!';
        } else {
            return 'Правильно! Вы угадали число!'
        }
    }
}
