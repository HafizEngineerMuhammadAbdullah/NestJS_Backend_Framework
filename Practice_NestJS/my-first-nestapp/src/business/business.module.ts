import { Module } from '@nestjs/common';
import { BusinessService } from './business.service.js';
import { BusinessController } from './business.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Business, BusinessSchema } from './schemas/business.schema.js';
import { Profile, ProfileSchema } from './schemas/profile.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {name:Business.name, schema:BusinessSchema},
      {name: Profile.name, schema:ProfileSchema}
    ])
  ],
  providers: [BusinessService],
  controllers: [BusinessController]
})
export class BusinessModule {}
