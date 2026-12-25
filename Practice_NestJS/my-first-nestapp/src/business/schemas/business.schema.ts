import {Prop, Schema,SchemaFactory} from '@nestjs/mongoose';
import { Document,Schema as MongooseSchema } from 'mongoose';
import { Profile } from './profile.schema.js';


// Referencing Data Model :-
@Schema()
export class Business extends Document{
    @Prop()
    name:string;


    @Prop({type:MongooseSchema.Types.ObjectId, ref: 'Profile'})
    profile: Profile;


}


export const BusinessSchema =  SchemaFactory.createForClass(Business);
