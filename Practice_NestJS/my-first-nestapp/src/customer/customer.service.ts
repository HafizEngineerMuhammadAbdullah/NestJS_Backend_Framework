// Injectable is a NestJS decorator that makes this class available to Nest's
// dependency-injection system so another class, such as a controller, can use it.
import { Injectable } from '@nestjs/common';
// Customer is the TypeScript interface describing a complete customer record.
import { Customer } from './interfaces/customer.interface.js';
// CustomerDto describes the customer fields accepted when creating a customer.
import { CustomerDto } from './dto/customer.dto.js';

// @Injectable() marks CustomerService as a provider NestJS can create and inject.
@Injectable()
export class CustomerService {

    // `private` means only methods in this class can access this property.
    // `Customer[]` means an array whose every item must have the Customer shape
    // (id, name, and age). For example: [{ id: 1, name: 'Ava', age: 20 }].
    // The empty array means there are no customers when the app first starts.
    // This is in-memory data: it is not saved to a database and resets on restart.
   private customers:Customer[] = [];


   // Return type `Customer[]` tells TypeScript and readers this method returns
   // an array of customer records. It does not create a copy of the array.
   getAllCustomers(): Customer[] {
      // `this` refers to this CustomerService instance; return its stored array.
      return this.customers;
   }


   // Accept a DTO (Data Transfer Object) with customer input fields and return
   // the completed customer record, including the generated id.
   addCustomer(customerDto: CustomerDto):Customer {
        // `newCustomer: Customer` declares that this object must match the
        // Customer interface, including its numeric id.
        const newCustomer:Customer = {
            // Date.getTime() gives the current time in milliseconds as a number.
            // It is used here as a simple example ID; a database normally assigns IDs.
            id:new Date().getTime(),
            // Object spread copies the DTO's enumerable properties into this object.
            // For example, { id: 1, ...{ name: 'Ava', age: 20 } } creates
            // { id: 1, name: 'Ava', age: 20 }. The id above remains included.
            ...customerDto
        };


        // Array.push mutates the customers array by adding this object at its end.
        this.customers.push(newCustomer);
        // Return the new record so the controller can send it in the HTTP response.
        return newCustomer;
   }



 
}
