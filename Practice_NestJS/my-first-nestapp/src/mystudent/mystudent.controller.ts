import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { StudentService } from '../student/student.service.js';
import { MyStudent } from './mystudent.schema.js';
import { MystudentService } from './mystudent.service.js';

@Controller('mystudent')
export class MystudentController {
    // inject the service
    constructor(private readonly myStudentService: MystudentService) { }

    @Post()
    async addStudent(@Body() data: Partial<MyStudent>) {
        return this.myStudentService.createStudent(data);
    }


    @Get()
    async getStudents() {
        return this.myStudentService.getAllStudents();
    }


    @Get(':id')
    async getStudent(@Param('id') id: string) {
        return this.myStudentService.getStudentById(id);
    }
}
