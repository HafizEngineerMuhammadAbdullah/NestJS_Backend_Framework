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

        return {
            message: `Employee with id ${id} has been removed Successfully... ${JSON.stringify(deletedData)}`
        }
    }


    //  Filter & Search(find) the Data using @Query from Supabase PostgreSQL Database:-
    // Query Paramaters(URL?key = value):-
    // filter data on the basis of name, or department, or position
    async searchEmployees(filters: { name?: string; department?: string; position?: string; }): Promise<Employee[]> {
        const query = this.employeeRepository.createQueryBuilder('employee');


        // ILIKE = ignore uppercase and lowercase letters, ignore case-sensitive
        // % = contains
        if (filters.name) {
            query.andWhere('employee.name ILIKE :name', { name: `%${filters.name}%` });//  Khan, Ali Khan, Khan Ahmed
        }

        if (filters.department) {
            query.andWhere('employee.department = :dept', { department: `${filters.department}` });//  Khan, Ali Khan, Khan Ahmed
        }


        if (filters.position) {
            query.andWhere('employee.position = :pos', { position: `${filters.position}` });//  Khan, Ali Khan, Khan Ahmed
        }


        return query.getMany();// get Multiple Data

    }
}