import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { GameService } from './game.service';

@Controller('game')
export class GameController {
    constructor(private readonly gameService: GameService) { }

    @Get('set-difficulty/:difficulty')
    setDifficulty(@Param('difficulty') difficulty: string): string {
        console.log(`Сложность установлена на ${difficulty}`);
        return this.gameService.setDifficulty(difficulty);
    }

    @Get('start-game')
    startGame(): string {
        console.log('Контроллер: начало новой игры');
        return this.gameService.startNewGame();
    }

    @Get('guess')
    guessNumber(@Query('number', ParseIntPipe) number: number): string {
        if(isNaN(number)){
            return 'Неверное число! Пожалуйста, укажите правильное число.'
        }
        return this.gameService.guessNumber(number);
    }
}
