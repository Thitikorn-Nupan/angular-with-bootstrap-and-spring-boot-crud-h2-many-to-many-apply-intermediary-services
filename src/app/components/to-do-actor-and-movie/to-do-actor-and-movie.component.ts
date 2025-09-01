import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ActorHttpService} from "../../services/actor-http.service";
import {MovieHttpService} from "../../services/movie-http.service";
import {ActorMovieHttpService} from "../../services/actor-movie-http.service";
import {HeaderColumn} from "../../intermediary/entities/header-column";
import {UsefulHelper} from "../../helpers/useful-helper";
import {Actor} from "../../entities/actor";
import {Movie} from "../../entities/movie";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {DynamicValidationForm} from "../../intermediary/entities/dynamic-validation-form";
import {DynamicDialogConfirm} from "../../intermediary/entities/dynamic-dialog-confirm";
import {ActorMovie} from "../../entities/actor-movie";

@Component({
  selector: 'app-to-do-actor-and-movie',
  templateUrl: './to-do-actor-and-movie.component.html',
  styleUrl: './to-do-actor-and-movie.component.css'
})
export class ToDoActorAndMovieComponent  implements OnInit ,AfterViewInit  {
  // ************** Tree Table
  protected tableTitle! : string
  protected data! : any[]
  protected dataId! : { field:string,value?:any }
  protected subData! : any[]
  protected enableNestedTable = false;
  protected headerColumns! : HeaderColumn[]
  protected subHeaderColumns! : HeaderColumn[]

  // ************** Validation Form Edit
  protected formTitleCreate! : string;
  protected formGroupCreate!: FormGroup;
  protected dynamicValidationsFormCreate!: DynamicValidationForm[];

  // ************** Dialog
  protected visibleDialog!: boolean ;
  protected cancelAbleDialog!: boolean ;
  protected dynamicDialogConfirm! :DynamicDialogConfirm

  private isRemoveMode! : {id: string, typeConfirm:boolean}

  constructor(private actorHttpService: ActorHttpService,private movieHttpService: MovieHttpService,private actorMovieHttpService:ActorMovieHttpService) {}

  ngOnInit(): void {
    this.setupTreeTable()
    this.setUpValidateFormCreate()
    this.setUpDialog()
  }

  ngAfterViewInit(): void {
    this.loadData()
  }


  // ************** Tree Table
  private setupTreeTable() {
    this.tableTitle = 'Actor Has Many Movies That Not In'
    this.headerColumns = UsefulHelper.convertObjectToHeaderColumns(new Actor(),["movies"])
    this.subHeaderColumns = UsefulHelper.convertObjectToHeaderColumns(new Movie(),["actors"])
    this.dataId = { // importance for toggle sub table // ** the field should map same name pk of your main table
      field : 'aid'
    }
  }

  private loadData(): void {
    this.actorHttpService.getSelectAll().subscribe((data: any) => this.data = data)
  }

  private loadSubData(aid:string): void {
    this.movieHttpService.getSelectAllNotInAid(aid).subscribe(data => (this.subData = data))
  }

  protected setInitialData($event: any[]) {
    this.data = $event // bind data
  }


  protected setTreeTableEvent($event: any) {
    this.dataId.value = $event.aid // store uuid of student then search uuid of student with stUuid of project
    this.enableNestedTable = true
    this.loadSubData(this.dataId.value)
  }

  protected setCloseTreeTableEvent() {
    this.enableNestedTable = false
  }


  // ************** Validation Form Create
  private setUpValidateFormCreate() {
    this.formTitleCreate = 'Validation Form Create';
    this.formGroupCreate = new FormGroup({})
    this.dynamicValidationsFormCreate = [
      {
        id: 'aid',
        label: 'Aid : ',
        type: 'text',
        formControlName: 'aid',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: null,
        placeholder: 'Ex, A001,...',
        isInputText: true,
      }, {
        id: 'mid',
        label: 'Mid : ',
        type: 'text',
        formControlName: 'mid',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: null,
        placeholder: 'Ex, M001,...',
        isInputText: true,
      },
    ]
  }

  protected setInitialFormGroupCreate($event: FormGroup) {
    this.formGroupCreate = $event;
  }

  protected setSubmitEventFormGroupCreate() {
    if (this.formGroupCreate.valid) {
      const values = this.formGroupCreate.value
      const aid = values['aid']
      const mid = values['mid']
      const actorMovie = new ActorMovie()
      actorMovie.mid = mid
      actorMovie.aid = aid
      this.actorMovieHttpService.postSaveOne(actorMovie).subscribe(res => {
        if (res) {
          this.loadSubData(aid)
        }
      },(errorResponse) => { // case valida failed
        this.visibleDialog = true
        this.dynamicDialogConfirm = {
          dialogTitle : 'Create Failed!',
          content : 'Cause : '+errorResponse['error']['message'],
          type : 'error'
        }
      })
    } else {
      this.visibleDialog = true
      this.dynamicDialogConfirm = {
        dialogTitle : 'Warning Input!',
        content : 'There are some empty input , should put some values before submit',
        type : 'warning'
      }
    }
  }

  protected setClearEventFormGroupCreate() {
    this.formGroupCreate.reset()
  }



  // ************** Dialog
  private setUpDialog(){
    this.visibleDialog = false;
    this.cancelAbleDialog = true;
  }

  protected setOkEventDialogConfirm() {
    this.visibleDialog = false
    if (this.isRemoveMode.typeConfirm) {

    }
  }

  protected setCloseEventDialogConfirm() {
    console.log('get close')
    this.visibleDialog = false
  }

  protected setCancelEventDialogConfirm() {
    console.log('get cancel')
    this.visibleDialog = false
  }
}
