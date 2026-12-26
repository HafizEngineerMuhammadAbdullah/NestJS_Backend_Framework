import { Module } from '@nestjs/common';
import { MyproductController } from './myproduct.controller.js';
import { MyproductService } from './myproduct.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { MyProduct, MyProductSchema } from './schemas/myproduct.schema.js';

@Module({
  imports:[
     MongooseModule.forFeature([
      {name: MyProduct.name, schema: MyProductSchema}])
  ],
  controllers: [MyproductController],
  providers: [MyproductService]
})
export class MyproductModule {}
