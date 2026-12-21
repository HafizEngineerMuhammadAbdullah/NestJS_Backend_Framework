import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MyStudentDocument = MyStudent & Document;

// add created_at and updated_at fields 
@Schema({timestamps: true})
export class MyStudent {
  @Prop({ required: true })
  name: string;

  @Prop({required: true})
  age: number;

  @Prop()
  email?: string;

}


export const StudentSchema = SchemaFactory.createForClass(MyStudent);
