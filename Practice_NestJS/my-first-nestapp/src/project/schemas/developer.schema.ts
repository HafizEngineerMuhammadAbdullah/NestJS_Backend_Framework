import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ref } from 'process';


@Schema({timestamps: true})
export class Developer extends Document {
    @Prop({required: true})
    name: string;


    @Prop({ type: [{type: Types.ObjectId, ref: 'Project'}]})
    projects: Types.ObjectId; // we could have multiple books

}


export const DeveloperSchema = SchemaFactory.createForClass(Developer)  ;
