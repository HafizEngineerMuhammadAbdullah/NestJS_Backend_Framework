// DTO Normally used for data transfer between client and server,but it can also be used for data validation and transformation. DTOs are often used in NestJS to define the shape of data that is sent and received by the application.
// But here it is not validating the data, it is just defining the shape of the data that is sent and received by the application.
// Incoming data from the Client/Frontend side is not strictly validated by Typescript/NestJS.

// Import property decorators from class-validator. Their rules are used at
// runtime only when a NestJS ValidationPipe (or equivalent validation code)
// validates an instance of this DTO; TypeScript types alone are compile-time checks.
import { IsInt, IsString } from "class-validator";

// Typescript help validated data type/DTO's at compile-time/Development time not run-time.Classes and Data Types are usually removed at run-time. 
// A class is a blueprint for objects. This DTO class describes the JSON fields
// the client should send when creating a customer; CustomerDto is its type name.
export class CustomerDto {
    // @IsString() adds a class-validator rule requiring name to be text,
    // for example "Ava". It does not convert other values into strings.
    @IsString()
   // `name: string` is a TypeScript property declaration: name should hold text.
   // The type helps during development but does not check raw JSON by itself.
   name: string;
   // @IsInt() adds a validation rule requiring age to be an integer such as 20,
   // rather than text "20" or a decimal such as 20.5.
   @IsInt()
   // `age: number` is TypeScript's numeric type; it includes integers and decimals.
   age: number;
}

// class-validator class-transformer typescript ki class ki properties ko validate krta hai.
// class-validator library => It make sures that the api data coming from the frontend is expected type or correct format or not.
//  class-transformer library transform plain json format to class instances.