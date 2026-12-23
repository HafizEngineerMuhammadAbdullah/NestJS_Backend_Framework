import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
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

    // update data completely/replace old data completely with new data
    @Put(':id')
    async updateStudent(@Param('id') id:string, @Body() data:Partial<MyStudent>){
          return this.myStudentService.updateStudent(id,data);
    }

    // update data partially/replace the old data partially with the new one
    @Patch(':id')
     async patchStudent(@Param('id') id:string, @Body() data:Partial<MyStudent>){
          return this.myStudentService.patchStudent(id,data);
    }


    @Delete(':id')
    async deleteStudent(@Param('id') id:string){
        return this.myStudentService.deleteStudent(id);
    }

}


// `queryTxt ETIMEOUT` means your app timed out while looking up DNS records for `cluster0.ibqcf9y.mongodb.net`. With a MongoDB Atlas `mongodb+srv://` URI, the driver uses DNS to discover the cluster’s servers, so this happens before it can connect to MongoDB.

// Common causes include a temporary DNS/network issue, VPN or firewall interference, or an incorrect cluster hostname in the connection URI. Check that the URI hostname matches the one shown in Atlas, then try again or test from another network. Atlas IP access-list problems usually cause a connection error later, not this DNS timeout.

// Avoid sharing your `.env` contents; it may contain database credentials.
