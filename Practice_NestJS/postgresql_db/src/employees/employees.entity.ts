import { Entity, PrimaryGeneratedColumn,Column } from "typeorm";


// Treat this class as Entity:-
@Entity()
export class Employee{
    @PrimaryGeneratedColumn()
    id:number;


    @Column()
    name: string;

    
    @Column()
    position: string;
    
    
    @Column()
    department: string;


    @Column()
    salary: number;
}