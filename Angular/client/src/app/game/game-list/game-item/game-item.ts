import { Component, OnInit, Input } from '@angular/core';
import { Game } from '../../model/game';

@Component({
    selector: 'app-game-item',
    templateUrl: './game-item.html',
    styleUrls: ['./game-item.scss'],
    standalone: false,
})
export class GameItem implements OnInit {

    @Input() game: Game;

    constructor() { }

    ngOnInit(): void {
    }

}
