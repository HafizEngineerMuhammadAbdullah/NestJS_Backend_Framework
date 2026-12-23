import { Module } from '@nestjs/common';
import { MyuserController } from './myuser.controller.js';
import { MyuserService } from './myuser.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { MyUser, MyUserSchema } from './schemas/myuser.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([{name: MyUser.name, schema:MyUserSchema}])
  ],
  controllers: [MyuserController],
  providers: [MyuserService]
})
export class MyuserModule {}
