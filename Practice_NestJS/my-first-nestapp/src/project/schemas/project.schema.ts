import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ref } from 'process';


@Schema({timestamps: true})
export class Project extends Document {
    @Prop()
    title: string;


    @Prop({ type: [{type: Types.ObjectId, ref: 'Developer'}]})
    developers: Types.ObjectId; // we could have multiple books

}


export const ProjectSchema = SchemaFactory.createForClass(Project);
