import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthorList } from './author/author-list/author-list';
import { CategoryList } from './category/category-list/category-list';
import { GameList } from './game/game-list/game-list';
import { LoanList } from './loan/loan-list/loan-list';


const routes: Routes = [
    { path: '', redirectTo: '/games', pathMatch: 'full'},
    { path: '', redirectTo: '/loans', pathMatch: 'full'},
    { path: 'categories', component: CategoryList },
    { path: 'authors', component: AuthorList },
    { path: 'games', component: GameList },
    { path: 'loans', component: LoanList },
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
