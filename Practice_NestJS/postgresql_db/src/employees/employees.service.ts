import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './employees.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class EmployeesService {
    constructor(
        // Inject the Entity into service
        // Repositiory : allow us to perform CRUD operations on the given enitity
        @InjectRepository(Employee) private employeeRepository: Repository<Employee>
    ) { }


    // Insert Data into Supabase PostgreSQL Database :-
    async create(employeeData: Partial<Employee>): Promise<Employee> {
        const employee = this.employeeRepository.create(employeeData);


        return this.employeeRepository.save(employee);
    }

    // Get/Fetch the Data(multiple records) from Supabase PostgreSQL Database
    async getEmployees(): Promise<Employee[]> {
        return this.employeeRepository.find();//find all records
    }

    // Get a specific record from from Supabase PostgreSQL Database
    async getEmployee(id: number): Promise<Employee> {
        const employee = await this.employeeRepository.findOneBy({ id });
        if (!employee) {// if id doesn;t exist
            throw new NotFoundException(`Employee with ID ${id} Not found`)
        }


        return employee;
    }


    // Update All fields of Data into  Supabase PostgreSQL Database:-
    // updatedData: kis new values sei existing data ko update krna hai
    async updateEmployee(id: number, updatedData: Partial<Employee>): Promise<Employee> {
        const employee = await this.employeeRepository.findOneBy({ id });
        if (!employee) {// if that id employee doesn;t exist
            throw new NotFoundException(`Employee with ID ${id} Not found`)
        }

        // Copy the values of all of the enumerable own properties from one or more source objects to a target object. Returns the target object.
        const updatedEmployee = Object.assign(employee, updatedData);
        return this.employeeRepository.save(updatedEmployee);
    }



    // Delete the Data/Record from Supabase PostgreSQL Database :-
    async deleteEmployee(id: number): Promise<{ message: string }> {
        const deletedData = await this.employeeRepository.delete(id);

        // When no row affected
        if (!deletedData.affected) {
            throw new NotFoundException(`Employee with id ${id} Not Found`);
        }




        // `employeeRepository.delete(id)` returns a TypeORM **delete result**, not the deleted employee. In this case it contains `raw: []` and `affected: 1`: one row was removed, but the query didn’t return that row.

        // `JSON.stringify(deletedData)` turns that result into text, which gets appended to your `message`. Your service returns `{ message: string }`, not an employee object. The backslashes you see (`\"`) are likely JSON escaping the quotes inside that message.

        // If you need to include the deleted employee’s details, fetch it before deleting, then return that saved entity along with the message. See `employees.service.ts`.
        return {
            message: `Employee with id ${id} has been removed Successfully... ${JSON.stringify(deletedData)}`
        }
    }


    //  Filter & Search(find) the Data using @Query from Supabase PostgreSQL Database:-
    // Query Paramaters(URL?key = value):-
    // filter data on the basis of name, department, position, or salary
    async searchEmployees(filters: { name?: string; department?: string; position?: string; salary?: number }): Promise<Employee[]> {
        const query = this.employeeRepository.createQueryBuilder('employee');


        // ILIKE = ignore uppercase and lowercase letters, ignore case-sensitive
        // % = contains
        if (filters.name) {
            query.andWhere('employee.name ILIKE :name', { name: `%${filters.name}%` });//  Khan, Ali Khan, Khan Ahmed
        }

        if (filters.department) {
            query.andWhere('employee.department = :department', { department: `${filters.department}` });//  Khan, Ali Khan, Khan Ahmed
        }


        if (filters.position) {
            query.andWhere('employee.position = :position', { position: `${filters.position}` });//  Khan, Ali Khan, Khan Ahmed
        }



        // The search route never reads or forwards salary from the URL, so the service filter is never given 50000. I’ll wire that query parameter through and ensure the service checks for undefined rather than treating zero as “not provided.”
        if (filters.salary !== undefined) {
            query.andWhere('employee.salary = :salary', { salary: filters.salary });
        }


        // I updated employees.controller.ts to parse and forward salary, and employees.service.ts to apply the filter whenever it’s provided.

        // Try http://localhost:3000/employees/search?salary=50000 again. I couldn’t verify with a build because the C: drive is full (ENOSPC); git diff --check passed



        return query.getMany();// get Multiple Data

    }
}