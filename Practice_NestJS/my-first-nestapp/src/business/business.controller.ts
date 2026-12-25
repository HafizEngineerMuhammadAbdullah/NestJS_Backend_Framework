import { Controller, Get, Post } from '@nestjs/common';
import { BusinessService } from './business.service.js';

@Controller('business')
export class BusinessController {
    constructor(private readonly businessService: BusinessService){}

    @Post()
    create(){
        return this.businessService.createBusiness();
    }


    @Get()
    getAll(){
        return this.businessService.findAll();
    }
}
