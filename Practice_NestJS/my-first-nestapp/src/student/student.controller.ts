// Import NestJS decorators for routing and reading data from HTTP requests.
import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
// Import the service that contains the student data operations.
import { StudentService } from './student.service.js';

// @Controller('student') gives every route in this class the `/student` prefix.
@Controller('student')
// A controller receives HTTP requests and delegates the actual work to a service.
export class StudentController {
    // NestJS injects StudentService here. `private readonly` creates a class
    // property that only this class can use and cannot reassign after construction.
    constructor(private readonly studentService: StudentService) { }

    // @Get() handles GET /student. No route parameter means it lists all students.
    @Get()
    getAll() {
        // Delegate to the service; NestJS serializes the returned data as JSON.
        return this.studentService.getAllStudents();
    }

    // @Get(':id') handles routes such as GET /student/2; `:id` is a URL parameter.
    @Get(':id')
    // URL parameters arrive as strings. Convert "2" to the number 2 before lookup.
    getById(@Param('id') id: string) {
        return this.studentService.getStudentById(Number(id));
    }

    // @Post() handles POST /student. @Body() reads the request's JSON body.
    @Post()
    // This TypeScript object type documents the expected fields, but does not
    // validate incoming JSON at runtime by itself.
    create(@Body() body: { name: string, age: number, course: string }) {
        return this.studentService.createStudent(body);
    }

    // @Put(':id') handles PUT /student/:id, replacing all editable student fields.
    @Put(':id')
    // `id` is a string from the URL; `body` contains the replacement fields.
    update(@Param('id') id: string, @Body() body: { name: string, age: number, course: string }) {
        return this.studentService.updateAllFields(Number(id), body);
    }

    // @Patch(':id') handles PATCH /student/:id, changing only fields in the body.
    @Patch(':id')
    // Partial<T> makes name, age, and course optional so any subset may be sent.
    patch(@Param('id') id: string, @Body() body: Partial<{ name: string, age: number, course: string }>) {
        return this.studentService.patchStudent(Number(id), body);
    }

    // @Delete(':id') handles DELETE /student/:id.
    @Delete(':id')
    // Convert the URL's string id to a number, then ask the service to remove it.
    remove(@Param('id') id:string){
        return this.studentService.deleteStudent(Number(id));
    }
}
