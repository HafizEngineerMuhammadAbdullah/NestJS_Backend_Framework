// Import decorators that connect class methods to HTTP routes and request data.
import { Body, Controller, Get, Post } from '@nestjs/common';
// The service owns the customer data operations; the controller delegates to it.
import { CustomerService } from './customer.service.js';
// This class describes the expected customer fields in the POST request body.
import { CustomerDto } from './dto/customer.dto.js';

// @Controller('customer') sets the route prefix, so methods below handle URLs
// beginning with /customer (for example, GET /customer).
@Controller('customer')
export class CustomerController {
   // to automatically inject the service through the Dependency Injection
   // The constructor parameter property stores the injected service as a field.
   // `private` restricts access to this class; `readonly` prevents reassignment.
   // `CustomerService` is the TypeScript type Nest uses to identify the provider.
   constructor(private readonly customerService: CustomerService){}

   // @Get() maps GET /customer to this method; no extra path segment is required.
   @Get()
   getCustomers(){
       // Ask the service for its customer array. NestJS sends the returned value
       // as the successful HTTP response (JSON for this array of objects).
       return this.customerService.getAllCustomers();
   }

   // @Post() maps POST /customer to this method.
   @Post()
   // @Body() extracts the request body, typically parsed from incoming JSON.
   // `createCustomerDto: CustomerDto` documents/typing the expected body shape;
   // decorators on the DTO are enforced only if runtime validation is configured.
   createCustomer(@Body() createCustomerDto: CustomerDto){
       // Delegate creation to the service; it generates an id, stores the record,
       // and returns it for NestJS to include in the HTTP response.
       return this.customerService.addCustomer(createCustomerDto);
   }
}
