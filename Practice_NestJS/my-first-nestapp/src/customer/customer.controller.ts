import { Body, Controller, Get, Post } from '@nestjs/common';
import { CustomerService } from './customer.service.js';
import { CustomerDto } from './dto/customer.dto.js';

@Controller('customer')
export class CustomerController {
   // to automatically inject the service through the Dependency Injection
   constructor(private readonly customerService: CustomerService){}

   @Get()
   getCustomers(){
       return this.customerService.getAllCustomers();
   }

   @Post()
   createCustomer(@Body() createCustomerDto: CustomerDto){
       return this.customerService.addCustomer(createCustomerDto);
   }
}
