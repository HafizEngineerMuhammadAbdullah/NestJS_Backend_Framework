import { Injectable } from '@nestjs/common';

@Injectable() // Decorator to mark this class as a provider that can be injected into other classes
export class ProductService {
   // private products: string[] = []; // Private property to store product names


   private products = [
    { id: 1, name: 'Iphone' , price: 10.99},
    { id: 2, name: 'Samsung Galaxy' , price: 9.99},
    { id: 3, name: 'Google Pixel' , price: 8.99},
   ]

   // Method to add a product to the list
   addProduct(productName: any): void {
       this.products.push(productName);
   }

    // Method to retrieve all products
    getProducts(): any[] {
        return this.products;
    }
    
    // Method to remove a product from the list
    removeProduct(productName: any): void {
        this.products = this.products.filter(product => product !== productName);
    }

    // Method to get the product by id
    getProductById(id: number): any | undefined {
        return this.products.find(product => product.id === id);
    }

}
