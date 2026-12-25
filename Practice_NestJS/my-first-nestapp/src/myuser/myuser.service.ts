import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { MyUser } from './schemas/myuser.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class MyuserService {
    constructor(@InjectModel(MyUser.name) private myUserModel : Model<MyUser>){}


    async createUser() : Promise<MyUser>{
        const myUser = new this.myUserModel({
            name: "Muhammad Abdullah",
            address: {
                street : '123',
                city: 'Karachi'
            }
        });

        return myUser.save();
    }


    async findAll() : Promise<MyUser[]>{
        return this.myUserModel.find();
    } 
}
