import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Book } from './schemas/book.schema.js';
import { Model } from 'mongoose';
import { Library } from './schemas/library.schema.js';

@Injectable()
export class LibraryService {
    constructor(
        @InjectModel(Book.name) private bookModel: Model<Book>,
         @InjectModel(Library.name) private libraryModel: Model<Library>
    ){}

     async createLibrary() : Promise<Library>{
       const book1 = await this.bookModel.create({
             title: 'JS ka Champion',
             author: 'Abdullah'
       })
       
       
       const book2 = await this.bookModel.create({
             title: 'React ka Champion',
             author: 'Abdullah'
       })


       const library = new this.libraryModel({
           name: 'Central Library',
           books : [book1._id, book2._id]
       })

       return library.save();
     }


     async getLibraries(): Promise<Library[]>{
        return this.libraryModel.find().populate('books').exec();
     }


}
