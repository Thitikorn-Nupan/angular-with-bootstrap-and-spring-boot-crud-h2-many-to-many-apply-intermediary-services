import {AfterViewInit, Component, OnInit} from '@angular/core';
import {HeaderColumn} from "../../intermediary/entities/header-column";
import {MovieHttpService} from "../../services/movie-http.service";
import {UsefulHelper} from "../../helpers/useful-helper";
import {Movie} from "../../entities/movie";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {DynamicValidationForm} from "../../intermediary/entities/dynamic-validation-form";
import {DynamicDialogConfirm} from "../../intermediary/entities/dynamic-dialog-confirm";

@Component({
  selector: 'app-to-do-movie',
  templateUrl: './to-do-movie.component.html',
  styleUrl: './to-do-movie.component.css'
})
export class ToDoMovieComponent implements OnInit ,AfterViewInit{
  // ************** Table
  protected tableTitle! : string
  protected data! : any[]
  protected headerColumns! : HeaderColumn[]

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

  constructor(private readonly movieHttpService:MovieHttpService) {}

  ngOnInit(): void {
    this.setupTreeTable()
    this.setUpValidateFormCreate()
    this.setUpValidateFormEdit()
    this.setUpDialog()
  }

  ngAfterViewInit() : void {
    this.loadData()
  }

  // ************** Tree Table
  private setupTreeTable() : void {
    this.tableTitle = 'Movies'
    this.headerColumns = UsefulHelper.convertObjectToHeaderColumns(new Movie(),["actors"])
  }

  private loadData(): void {
    this.movieHttpService.getSelectAll().subscribe((data: any) => this.data = data)
  }

  protected setInitialData($event: any[]) : void {
    this.data = $event // bind data
  }

  protected setEditEvent($event : any) : void {
    this.formGroupEdit.patchValue({
      mid: $event.mid,
      title: $event.title,
      categories: $event.categories,
      rate: $event.rate,
      year: $event.year,
    })
    this.enableFormEdit = true
  }

  protected setRemoveEvent($event : any) : void {
    this.isRemoveMode = {
      id:$event.mid,
      typeConfirm : true
    }
    this.visibleDialog = true
    this.dynamicDialogConfirm = {
      dialogTitle : 'Confirm Process',
      content : 'Are you sure you want to remove record?',
      type : 'confirm'
    }
  }

  // ************** Validation Form Create
  private setUpValidateFormCreate() : void {
    this.formTitleCreate = 'Validation Form Create';
    this.formGroupCreate = new FormGroup({})
    this.dynamicValidationsFormCreate = [
      {
        id: 'mid',
        label: 'Mid : ',
        type: 'text',
        formControlName: 'mid',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: null,
        placeholder: 'Ex, M001,...',
        isInputText: true,
      },
      {
        id: 'title',
        label: 'Title : ',
        type: 'text',
        formControlName: 'title',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Title',
        placeholder: 'Ex, Taken 3,...',
        isInputText: true,
      },
      {
        id: 'categories',
        label: 'categories : ',
        type: 'text',
        formControlName: 'categories',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Categories',
        placeholder: 'Ex, Action,...',
        isInputText: true,
      },
      {
        id: 'rate',
        label: 'Rate : ',
        type: 'number',
        formControlName: 'rate',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Rate',
        placeholder: 'Ex, 2.2,...',
        isInputText: false,
        isInputNumber : {step:0.1}
      },
      {
        id: 'year',
        label: 'Year : ',
        type: 'date',
        formControlName: 'year',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Year',
        placeholder: null,
        isInputText: false,
        isDate : true
      }
    ]
  }

  protected setInitialFormGroupCreate($event: FormGroup) : void {
    this.formGroupCreate = $event;
  }

  protected setSubmitEventFormGroupCreate() : void {
    if (this.formGroupCreate.valid) {
      const values = this.formGroupCreate.value
      const movie = this.setMovie(values);
      this.movieHttpService.postSaveOne(movie).subscribe(res => {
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

  private setMovie(values: any) : Movie   {
    const movie = new Movie()
    movie.mid = values['mid']
    movie.year = values['year']
    movie.title = values['title']
    movie.categories = values['categories']
    movie.rate = values['rate']
    return movie;
  }

  protected setClearEventFormGroupCreate() : void {
    this.formGroupCreate.reset()
  }


  // ************** Validation Form Edit
  private setUpValidateFormEdit() : void {
    this.formTitleEdit = 'Validation Form Edit';
    this.formGroupEdit = new FormGroup({})
    this.dynamicValidationsFormEdit = [
      {
        id: 'mid',
        label: 'Mid : ',
        type: 'text',
        formControlName: 'mid',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: null,
        placeholder: 'Ex, M001,...',
        isInputText: true,
        isReadOnly:true
      },
      {
        id: 'title',
        label: 'Title : ',
        type: 'text',
        formControlName: 'title',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Title',
        placeholder: 'Ex, Taken 3,...',
        isInputText: true,
      },
      {
        id: 'categories',
        label: 'categories : ',
        type: 'text',
        formControlName: 'categories',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Categories',
        placeholder: null,
        isInputText: true,
      },
      {
        id: 'rate',
        label: 'Rate : ',
        type: 'number',
        formControlName: 'rate',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Rate',
        placeholder: 'Ex, 2.2,...',
        isInputText: false,
        isInputNumber : {step:0.1}
      },
      {
        id: 'year',
        label: 'Year : ',
        type: 'date',
        formControlName: 'year',
        formControl: new FormControl(null, Validators.required),
        invalidMessage: '* Invalid Year',
        placeholder: null,
        isInputText: false,
        isDate : true
      }
    ]

  }

  protected setInitialFormGroupEdit($event: FormGroup) : void {
    this.formGroupEdit = $event;
  }

  protected setCloseEventFormGroupEdit() : void {
    this.enableFormEdit = false
  }

  protected setSubmitEventFormGroupEdit() : void {
    if (this.formGroupEdit.valid) {
      const values = this.formGroupEdit.value
      const movie = this.setMovie(values);
      this.movieHttpService.putEditOne(movie).subscribe(res => {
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

  protected setClearEventFormGroupEdit() : void {
    this.formGroupEdit.patchValue({
      title: null,
      categories: null,
      rate: null,
      year: null,
    })
  }



  // ************** Dialog
  private setUpDialog() : void{
    this.visibleDialog = false;
    this.cancelAbleDialog = true;
  }

  protected setOkEventDialogConfirm() : void {
    this.visibleDialog = false
    if (this.isRemoveMode.typeConfirm) {
      this.movieHttpService.deleteDeleteOneByPk(this.isRemoveMode.id).subscribe(res => {
        if (res) {
          this.loadData()
          this.isRemoveMode.typeConfirm = false
        }
      }, (error) => {
        console.error(error)
      })
    }
  }

  protected setCloseEventDialogConfirm() : void {
    this.visibleDialog = false
  }

  protected setCancelEventDialogConfirm() : void {
    this.visibleDialog = false
  }

}
