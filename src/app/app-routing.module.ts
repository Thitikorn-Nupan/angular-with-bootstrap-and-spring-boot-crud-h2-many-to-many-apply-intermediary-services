import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ToDoActorAndMovieComponent} from "./components/to-do-actor-and-movie/to-do-actor-and-movie.component";
import {ToDoMovieComponent} from "./components/to-do-movie/to-do-movie.component";
import {ToDoActorComponent} from "./components/to-do-actor/to-do-actor.component";
import {HomeComponent} from "./components/home/home.component";

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'to-do-actor', component: ToDoActorComponent },
  { path: 'to-do-movie', component: ToDoMovieComponent },
  { path: 'to-do-actor-and-movie', component: ToDoActorAndMovieComponent },
  { path: '**', redirectTo: '/', pathMatch: 'full'} // Any request as '' , / will redirect to /options
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], // easier for deploy
  exports: [RouterModule]
})
export class AppRoutingModule { }
