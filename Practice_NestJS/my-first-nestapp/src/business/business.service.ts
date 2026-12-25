import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Business } from './schemas/business.schema.js';
import { Model } from 'mongoose';
import { Profile } from './schemas/profile.schema.js';

@Injectable()
export class BusinessService {
    constructor(
        @InjectModel(Business.name) private businessModel: Model<Business>,
        @InjectModel(Profile.name) private profileModel: Model<Profile>
    ) { }


    async createBusiness(): Promise<Business> {
        const profile = await new this.profileModel({
            age: 20,
            qualification: 'Masters'
        }).save();


        const business = await new this.businessModel({
            name: 'Dr Abdullah',
            profile: profile._id
        });

        return business.save();

    }




    async findAll(): Promise<Business[]> {
        // populate the related data as well
        return this.businessModel.find().populate('profile').exec();
    }
}
