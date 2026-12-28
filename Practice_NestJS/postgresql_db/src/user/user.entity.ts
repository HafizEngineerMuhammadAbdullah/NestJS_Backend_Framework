import { Entity, PrimaryGeneratedColumn, Column} from 'typeorm';

// Connect NestJS with Supabase PostgreSQL Database:-
@Entity()
export class User{
    @PrimaryGeneratedColumn()
    id:number;


    @Column()
    name:string;
}




