import { Injectable } from '@nestjs/common';
import { Customer } from './interfaces/customer.interface.js';
import { CustomerDto } from './dto/customer.dto.js';

@Injectable()
export class CustomerService {

    // user defined data type [Customer Array]
   private customers:Customer[] = [];


   getAllCustomers(): Customer[] {
      return this.customers;
   }


   addCustomer(customerDto: CustomerDto):Customer {
        const newCustomer:Customer = {
            id:new Date().getTime(),
            ...customerDto
        };


        this.customers.push(newCustomer);
        return newCustomer;
   }



 
}
