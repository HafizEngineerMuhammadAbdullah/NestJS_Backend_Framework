import { Module } from '@nestjs/common';
import { MystudentController } from './mystudent.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { MystudentService } from './mystudent.service.js';
import { MyStudent, StudentSchema } from './mystudent.schema.js';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: MyStudent.name, schema: StudentSchema }]),
    ],
    controllers: [MystudentController],
    providers: [MystudentService]
})
export class MystudentModule {}





// `@Module()` expects a Nest module metadata object. The `MongooseModule.forFeature(...)` call is currently written as a bare expression inside that object, so TypeScript reports “`,` expected” and then flags `MongooseModule` as an unknown metadata property.

// Put the call in the `imports` array in `mystudent.module.ts`:

// ```ts
// @Module({
//   imports: [
//     MongooseModule.forFeature([
//       { name: Student.name, schema: StudentSchema },
//     ]),
//   ],
//   controllers: [MystudentController],
//   providers: [MystudentService],
// })
// ```

// `MongooseModule` is already imported correctly; it just needs to be registered under `imports`.

