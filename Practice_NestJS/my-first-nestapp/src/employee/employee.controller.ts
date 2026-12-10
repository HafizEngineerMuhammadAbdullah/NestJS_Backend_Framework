import { Controller, Get } from '@nestjs/common';

@Controller('employee')
export class EmployeeController {
    @Get()
    getEmployees(): string[] {
        return ['John Doe', 'Jane Smith', 'Alice Johnson'];
    }
}
