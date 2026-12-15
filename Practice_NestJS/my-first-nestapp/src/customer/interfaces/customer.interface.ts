// An interface describes the required structure of an object for TypeScript.
// It is checked during development/compilation and is not a runtime validator.
export interface Customer{
    // `id` must be a number, for example 1. The service currently creates it.
    id:number;
    // `name` must be text, for example 'Ava'.
    name: string;
    // `age` must be a number, for example 20.
    age: number;
}