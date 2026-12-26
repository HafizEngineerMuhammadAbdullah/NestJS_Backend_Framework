import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { MyProduct } from './schemas/myproduct.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class MyproductService {

    constructor(@InjectModel(MyProduct.name) private myProductModel: Model<MyProduct>) { }

    async createProduct(): Promise<MyProduct> {
        const product = await new this.myProductModel({
            title: 'Gaming Laptop',
            tags: [
                { name: 'Electronics' },
                { name: 'gaming' },
                { name: 'laptop' },
            ]
        })

        return product.save();
    }




    async getAllProducts() : Promise<MyProduct[]> {
        return this.myProductModel.find();
    }

}
