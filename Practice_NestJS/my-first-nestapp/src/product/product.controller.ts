import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { AuthGuard } from '../guards/auth/auth.guard.js';

@Controller('product')
export class ProductController {
    constructor(private readonly productService: ProductService
    ) {}

    //  Handle Routes
    @Get()
    @UseGuards(AuthGuard)
    getProducts(): string[] {
        return this.productService.getProducts();
    }


    @Get(':id') // :id - dynamic route parameter to capture the product ID from the URL 
    getProduct(@Param('id') id:string){
        return this.productService.getProductById(Number(id));
    }
}
