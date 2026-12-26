import { Controller, Get, Post } from '@nestjs/common';
import { MyproductService } from './myproduct.service.js';
// Implement One to Many Relationship using Embedding Data Modeling:-
// One record is related with many records
// ek record/entity multiple records/entities ke sath relation mei hoga.
 
@Controller('myproduct')
export class MyproductController {
    constructor(private readonly myProductService : MyproductService){}



    @Post()
    create(){
        return this.myProductService.createProduct();
    }


    @Get()
    getAll(){
        return this.myProductService.getAllProducts();
    }

}
