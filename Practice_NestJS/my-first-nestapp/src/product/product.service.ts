import { Injectable } from '@nestjs/common';

@Injectable() // Decorator to mark this class as a provider that can be injected into other classes
export class ProductService {
   private products: string[] = []; // Private property to store product names

   // Method to add a product to the list
   addProduct(productName: string): void {
       this.products.push(productName);
   }

    // Method to retrieve all products
    getProducts(): string[] {
        return this.products;
    }
    
    // Method to remove a product from the list
    removeProduct(productName: string): void {
        this.products = this.products.filter(product => product !== productName);
    }

    // Method to get the product by id
    getProductById(id: number): string | undefined {
        return this.products[id];
    }

}
