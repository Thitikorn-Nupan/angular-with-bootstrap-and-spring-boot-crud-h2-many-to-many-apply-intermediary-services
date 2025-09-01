import {AfterViewInit, Component, OnInit} from '@angular/core';
import {HeaderColumn} from "../../intermediary/entities/header-column";
import {ActorHttpService} from "../../services/actor-http.service";
import {UsefulHelper} from "../../helpers/useful-helper";
import {Actor} from "../../entities/actor";
import {Movie} from "../../entities/movie";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {DynamicValidationForm} from "../../intermediary/entities/dynamic-validation-form";
import {DynamicDialogConfirm} from "../../intermediary/entities/dynamic-dialog-confirm";

@Component({
  selector: 'app-to-do-actor',
  templateUrl: './to-do-actor.component.html',
  styleUrl: './to-do-actor.component.css'
})
export class ToDoActorComponent implements OnInit , AfterViewInit{
  // ************** Tree Table
  protected tableTitle! : string
  protected data! : any[]
  protected dataId! : { field:string,value?:any }
  protected subData! : any[]
  protected enableNestedTable = false;
  protected headerColumns! : HeaderColumn[]
  protected subHeaderColumns! : HeaderColumn[]

  // ************** Validation Form Edit
  protected closeAbleFormEdit : boolean = true;
  protected enableFormEdit : boolean = false;
  protected formTitleEdit! : string;
  protected formGroupEdit!: FormGroup;
  protected dynamicValidationsFormEdit!: DynamicValidationForm[];

  // ************** Validation Form Edit
  protected formTitleCreate! : string;
  protected formGroupCreate!: FormGroup;
  protected dynamicValidationsFormCreate!: DynamicValidationForm[];


  // ************** Dialog
  protected visibleDialog!: boolean ;
  protected cancelAbleDialog!: boolean ;
  protected dynamicDialogConfirm! :DynamicDialogConfirm

  private isRemoveMode! : {id: string, typeConfirm:boolean}

  constructor(private actorHttpService : ActorHttpService) {}

  ngOnInit(): void {
    this.setupTreeTable()
    this.setUpValidateFormCreate()
    this.setUpValidateFormEdit()
    this.setUpDialog()
  }

  ngAfterViewInit(): void {
    this.loadData()
  }

  // ************** Tree Table
  private setupTreeTable() {
    this.tableTitle = 'Actor Has Many Movies'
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
    this.actorHttpService.getSelectOneIncludeRelationByPk(aid).subscribe((data : any) => this.subData = data.movies)
  }

  protected setInitialData($event: any[]) {
    this.data = $event // bind data
  }

  protected setEditEvent($event : any) {
    this.formGroupEdit.patchValue({
      aid: $event.aid,
      fullName: $event.fullName,
      born: $event.born,
      contact: $event.contact
    })
    this.enableFormEdit = true
  }

  protected setRemoveEvent($event : any) {
    this.isRemoveMode = {
      id:$event.aid,
      typeConfirm : true
    }
    this.visibleDialog = true
    this.dynamicDialogConfirm = {
      dialogTitle : 'Confirm Process',
      content : 'Are you sure you want to remove record?',
      type : 'confirm'
    }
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
      },
      {
        id: 'fullName',
        label: 'Full name : ',
        type: 'text',
        formControlName: 'fullName',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Full Name',
        placeholder: 'Ex, Alex Ryder,...',
        isInputText: true,
      },
      {
        id: 'born',
        label: 'Born : ',
        type: 'date',
        formControlName: 'born',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid born',
        placeholder: null,
        isInputText: false,
        isDate:true
      },
      {
        id: 'contact',
        label: 'Contact : ',
        type: 'text',
        formControlName: 'contact',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Contact',
        placeholder: 'Ex, 0623232321,...',
        isInputText: true,
      }
    ]
  }

  protected setInitialFormGroupCreate($event: FormGroup) {
    this.formGroupCreate = $event;
  }

  protected setSubmitEventFormGroupCreate() {
    if (this.formGroupCreate.valid) {
      const values = this.formGroupCreate.value
      const actor = new Actor()
      actor.aid = values['aid']
      actor.fullName = values['fullName']
      actor.born = values['born']
      actor.contact = values['contact']
      this.actorHttpService.postSaveOne(actor).subscribe((res) => {
        if (res) {
          this.loadData()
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



  // ************** Validation Form Edit
  private setUpValidateFormEdit() {
    this.formTitleEdit = 'Validation Form Edit';
    this.formGroupEdit = new FormGroup({})
    this.dynamicValidationsFormEdit = [
      {
        id: 'aid',
        label: 'Aid : ',
        type: 'text',
        formControlName: 'aid',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: null,
        placeholder: 'Ex, A001,...',
        isInputText: true,
        isReadOnly:true
      },
      {
        id: 'fullName',
        label: 'Full name : ',
        type: 'text',
        formControlName: 'fullName',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Full Name',
        placeholder: 'Ex, Alex Ryder,...',
        isInputText: true,
      },
      {
        id: 'born',
        label: 'Born : ',
        type: 'date',
        formControlName: 'born',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid born',
        placeholder: null,
        isInputText: false,
        isDate:true
      },
      {
        id: 'contact',
        label: 'Contact : ',
        type: 'text',
        formControlName: 'contact',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Contact',
        placeholder: 'Ex, 0623232321,...',
        isInputText: true,
      }
    ]
  }

  protected setInitialFormGroupEdit($event: FormGroup) {
    this.formGroupEdit = $event;
  }

  protected setCloseEventFormGroupEdit() {
    this.enableFormEdit = false
  }

  protected setSubmitEventFormGroupEdit() {
    if (this.formGroupEdit.valid) {
      const values = this.formGroupEdit.value
      const actor = new Actor()
      actor.aid = values['aid']
      actor.fullName = values['fullName']
      actor.born = values['born']
      actor.contact = values['contact']
      this.actorHttpService.putEditOne(actor).subscribe(res => {
        if (res) {
          this.loadData()
        }
      },(errorResponse) => { // case valida failed
        this.visibleDialog = true
        this.dynamicDialogConfirm = {
          dialogTitle : 'Update Failed!',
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

  protected setClearEventFormGroupEdit() {
    this.formGroupEdit.patchValue({
      fullName: null,
      born: null,
      contact: null
    })
  }



  // ************** Dialog
  private setUpDialog(){
    this.visibleDialog = false;
    this.cancelAbleDialog = true;

  }

  protected setOkEventDialogConfirm() {
    this.visibleDialog = false
    if (this.isRemoveMode.typeConfirm) {
      this.actorHttpService.deleteDeleteOneByPk(this.isRemoveMode.id).subscribe(res => {
        if (res) {
          this.loadData()
          this.isRemoveMode.typeConfirm = false
        }
      }, (error) => {
        console.error(error)
      })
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
