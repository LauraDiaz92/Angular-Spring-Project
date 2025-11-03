import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { CategoryService } from '../category';
import { Category } from '../model/category';


@Component({
  selector: 'app-category-edit',
  standalone: false,
  templateUrl: './category-edit.html',
  styleUrl: './category-edit.scss'
})

export class CategoryEdit implements OnInit {
  
  category : Category;

  constructor(
    public dialogRef: MatDialogRef<CategoryEdit>,
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {
    // se modifica en la lista tambien porque es el mismo objeto
    this.category = new Category();  

    // Se hace una copia del objeto y no se modifica en la lista
    //if (this.data.category != null) {
        //this.category = Object.assign({}, this.data.category);
      //}
      //else {
        //this.category = new Category();
      //}
  }

  onSave() {
    this.categoryService.saveCategory(this.category).subscribe(result => {
      this.dialogRef.close();
    });    
  }  

  onClose() {
    this.dialogRef.close();
  }
}
