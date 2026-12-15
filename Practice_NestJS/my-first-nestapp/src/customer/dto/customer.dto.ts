// DTO Normally used for data transfer between client and server,but it can also be used for data validation and transformation. DTOs are often used in NestJS to define the shape of data that is sent and received by the application.
// But here it is not validating the data, it is just defining the shape of the data that is sent and received by the application.
// Incoming data from the Client/Frontend side is not strictly validated by Typescript/NestJS.

import { IsInt, IsString } from "class-validator";

// Typescript help validated data type/DTO's at compile-time/Development time not run-time.Classes and Data Types are usually removed at run-time. 
export class CustomerDto {
    @IsString()
   name: string;
   @IsInt()
   age: number;
}

// class-validator class-transformer typescript ki class ki properties ko validate krta hai.
// class-validator library => It make sures that the api data coming from the frontend is expected type or correct format or not.
//  class-transformer library transform plain json format to class instances.