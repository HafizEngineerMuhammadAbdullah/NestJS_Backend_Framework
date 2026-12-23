import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { MyStudent, MyStudentDocument } from './mystudent.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class MystudentService {
    constructor(
        // use to Register Schema
        @InjectModel(MyStudent.name) private studentModel: Model<MyStudentDocument>
    ) { }



    async createStudent(data: Partial<MyStudent>): Promise<MyStudent> {
        const newStudent = new this.studentModel(data);
        return newStudent.save();//insert the data into database
    }


    async getAllStudents(): Promise<MyStudent[]> {
        return this.studentModel.find().exec();//handle promises precisely
    }

    async getStudentById(id: string): Promise<MyStudent | null> {
        return this.studentModel.findById(id).exec();//handle promises precisely
    }


    async updateStudent(id: string, data: Partial<MyStudent>): Promise<MyStudent | null> {
        // return this.studentModel.findByIdAndUpdate(id, data, { new: true }).exec();
        const updatedData = await this.studentModel.findByIdAndUpdate(
            id,
            {
                name: data.name ?? null,
                age: data.age ?? null,
                email: data.email ?? null,
            },
            { overwrite: true, new: true });
        return updatedData;
    }

    async patchStudent(id: string, data: Partial<MyStudent>): Promise<MyStudent | null> {
        return this.studentModel.findByIdAndUpdate(id, data, { new: true }).exec();
    }



    async deleteStudent(id: string): Promise<MyStudent | null> {
          return this.studentModel.findByIdAndDelete(id).exec();
    }


}


// Use computer
// Completed with input: {
//   "code": "var windows = cua.listWindows();"
// }

// Use computer
// Completed with input: {
//   "code": "var vscodeWin = windows.find(w => w.app === 'Microsoft.VisualStudioCode'); var vscode = cua.getApp({windowId: vscodeWin.id, app: vscodeWin.app});"
// }

// Use computer
// Completed with input: {
//   "code": "vscode.getAXStateAndScreenshot();"
// }

// Use computer
// Completed with input: {
//   "code": "vscode.getAXState({maxDepth: 50, maxChildren: 500, disableDiffing: true});"
// }

// Use computer
// Completed with input: {
//   "code": "vscode.getScreenshot();"
// }

// I can see the terminal output. Nest is failing to start because it can’t resolve **`MyStudentModel`** while creating `MystudentService` in the `AppModule` context.

// The cause is that `MystudentService` (and `MystudentController`) are registered in both `app.module.ts` and `mystudent.module.ts`. The model is registered with `MongooseModule.forFeature(...)` only in `MystudentModule`, so the service should be created there.

// Keep `MystudentService` and `MystudentController` in `MystudentModule`, and remove them from `AppModule`’s `providers` and `controllers`. `AppModule` should import `MystudentModule`, as it already does.

