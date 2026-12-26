import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Tag } from './tag.schema.js';


@Schema()
export class MyProduct extends Document {
    @Prop()
    title: string;


    @Prop({ type: [Tag] })
    tags: Tag[];

}


export const MyProductSchema = SchemaFactory.createForClass(MyProduct);
