import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Address } from './address.schema.js';


// Embedding Data Model
@Schema()
export class MyUser extends Document{
    @Prop()
    name: string;

    @Prop({type: Address})
    address: Address;
}


export const MyUserSchema = SchemaFactory.createForClass(MyUser);