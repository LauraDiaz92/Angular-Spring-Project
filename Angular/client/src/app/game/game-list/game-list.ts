import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CategoryService } from '../../category/category';
import { Category } from '../../category/model/category';
import { GameEdit } from '../game-edit/game-edit';
import { GameService } from '../game';
import { Game } from '../model/game';

@Component({
    selector: 'app-game-list',
    templateUrl: './game-list.html',
    styleUrls: ['./game-list.scss'],
    standalone: false
})
export class GameList implements OnInit {

    categories : Category[];
    games: Game[];
    filterCategory: Category;
    filterTitle: string;

    constructor(
        private gameService: GameService,
        private categoryService: CategoryService,
        public dialog: MatDialog,
    ) { }

    ngOnInit(): void {

        this.gameService.getGames().subscribe(
            games => this.games = games
        );

        this.categoryService.getCategories().subscribe(
            categories => this.categories = categories
        );
    }

    onCleanFilter(): void {
        this.filterTitle = null;
        this.filterCategory = null;

        this.onSearch();
    }

    onSearch(): void {

        let title = this.filterTitle;
        let categoryId = this.filterCategory != null ? this.filterCategory.id : null;

        this.gameService.getGames(title, categoryId).subscribe(
            games => this.games = games
        );
    }

    createGame() {    
        const dialogRef = this.dialog.open(GameEdit, {
            data: {}
        });

        dialogRef.afterClosed().subscribe(result => {
            this.ngOnInit();
        });    
    }  

    editGame(game: Game) {
        const dialogRef = this.dialog.open(GameEdit, {
            data: { game: game }
        });

        dialogRef.afterClosed().subscribe(result => {
            this.onSearch();
        });
    }
}
