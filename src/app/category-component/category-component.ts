import { Component, inject } from '@angular/core';
import { CategoryService } from '../category-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-category-component',
  imports: [FormsModule],
  templateUrl: './category-component.html',
  styleUrl: './category-component.css',
})
export class CategoryComponent {
private service = inject(CategoryService);
categories: any[] = [];
categoryName = '';

ngOnInit(){
  this.loadCategories();  }
loadCategories() {
    this.service.getAll().subscribe((data) =>{
       this.categories = data;  });
}

addCategory() {
  if (this.categoryName.trim() === '') return;
  this.service.addCategory({ name: this.categoryName}).subscribe(() => {
    this.categoryName = '';
    this.loadCategories();  })
}

deleteCategory(id: number){
  this.service.delete(id).subscribe(() => {
    this.loadCategories();   });
}

}
