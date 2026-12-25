import { Controller, Get, Post } from '@nestjs/common';
import { MyuserService } from './myuser.service.js';

@Controller('myuser')
export class MyuserController {
   constructor(private readonly myUserService : MyuserService){}


   @Post()
   create(){
    return this.myUserService.createUser();
    
   }


   @Get()
   getAll(){
    return this.myUserService.findAll();
   }



}
