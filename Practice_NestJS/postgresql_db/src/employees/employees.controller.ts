import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from '@nestjs/common';
import { EmployeesService } from './employees.service.js';
import { Employee } from './employees.entity.js';
import { SupabaseAuthGuard } from '../auth/supabase-auth/supabase-auth.guard.js';

@Controller('employees')
export class EmployeesController {
    // Inject the Service
    constructor(private readonly employeeService: EmployeesService) { }

    // Request ki body parameter mei Data milai ga
    @Post()
    async createEmployee(@Body() body: Partial<Employee>): Promise<Employee> {
        return this.employeeService.create(body);
    }

    @UseGuards(SupabaseAuthGuard)
    @Get()
    findAll(): Promise<Employee[]> {
        return this.employeeService.getEmployees();
    }



    @Get('search')
    async searchEmployees(@Query('name') name?: string,
        @Query('department') department?: string,
        @Query('position') position?: string,
        @Query('salary', new ParseIntPipe({ optional: true })) salary?: number,
    ): Promise<Employee[]> {
        return this.employeeService.searchEmployees({ name, department, position, salary });
    }


    // Params mei id aigi
    @Get(':id')
    findOne(@Param('id') id: number): Promise<Employee> {
        return this.employeeService.getEmployee(id);
    }

    @Put(':id')
    async updateEmployee(@Param('id') id: number, @Body() body: Partial<Employee>): Promise<Employee> {
        return this.employeeService.updateEmployee(id, body);
    }

    @Delete(':id')
    async removeEmployee(@Param('id') id: number) {
        return this.employeeService.deleteEmployee(id);
    }
}
