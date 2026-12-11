import { Controller, Get } from '@nestjs/common';
import { CategoryService } from './category.service.js';

@Controller('category')
export class CategoryController {
    // injecting dependency
    constructor(private readonly categoryService: CategoryService) {}

    @Get() // fetch all categories when hit get request
    getAllCategories() {
        return this.categoryService.getCategories();
    }
}
