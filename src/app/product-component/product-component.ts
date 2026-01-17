import { Component, inject } from '@angular/core';
import { ProductService } from '../product-service';
import { CategoryService } from '../category-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-component',
  imports: [FormsModule],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  products:any[]=[];
  categories:any[]=[];
  product={id:0, name:'', price:0, category:{id:0}};
  isEdit=false;

  ngOnInit():void{
  this.loadProducts();  
  this.loadCategories();  
}

loadProducts() {
    this.productService.getAll().subscribe(data => this.products = data);
}

loadCategories() {
    this.categoryService.getAll().subscribe(data => this.categories = data);
}

saveProduct() 
{
if(this.isEdit && this.product.id)
{
  this.productService.update(this.product.id, this.product).subscribe(() =>
   {
    this.loadProducts();
   });
  }
else{
  this.productService.add(this.product).subscribe(() => { this.loadProducts();});
}
}

editProduct(p:any)
{
  category:{{id:p.category.id}}; 
}

deleteProduct(id:any)
{
  this.productService.delete(id).subscribe(() => this.loadProducts());
}


}

