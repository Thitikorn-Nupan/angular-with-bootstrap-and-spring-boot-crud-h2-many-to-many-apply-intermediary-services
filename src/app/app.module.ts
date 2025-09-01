import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MenubarComponent } from './components/menubar/menubar.component';
import { ToDoActorComponent } from './components/to-do-actor/to-do-actor.component';
import { ToDoMovieComponent } from './components/to-do-movie/to-do-movie.component';
import { ToDoActorAndMovieComponent } from './components/to-do-actor-and-movie/to-do-actor-and-movie.component';
import { HomeComponent } from './components/home/home.component';
import {DynamicTreeTableComponent} from "./intermediary/components/dynamic-table/dynamic-tree-table.component";
import {
  DynamicDialogConfirmComponent
} from "./intermediary/components/dynamic-dialog-confirm/dynamic-dialog-confirm.component";
import {DynamicDialogFormComponent} from "./intermediary/components/dynamic-dialog-form/dynamic-dialog-form.component";
import {
  DynamicValidationFormComponent
} from "./intermediary/components/dynamic-validation-form/dynamic-validation-form.component";
import {provideHttpClient, withInterceptorsFromDi} from "@angular/common/http";
import {ReactiveFormsModule} from "@angular/forms";

@NgModule({
  declarations: [
    AppComponent,
    MenubarComponent,
    HomeComponent,
    ToDoActorComponent,
    ToDoMovieComponent,
    ToDoActorAndMovieComponent,
    DynamicTreeTableComponent,
    DynamicDialogConfirmComponent,
    DynamicDialogFormComponent,
    DynamicValidationFormComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()) // for http client
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
