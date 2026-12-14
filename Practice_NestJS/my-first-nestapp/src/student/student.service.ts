import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {


    // Added three student objects to the students array in student.service.ts. Each has an id, name, age, and course. 
    private students = [
        {
            id: 1,
            name: 'Abdullah Khan',
            age: 20,
            course: 'Computer Science',
        },
        {
            id: 2,
            name: 'Ayesha Khan',
            age: 20,
            course: 'Computer Science',
        },
        {
            id: 3,
            name: 'Hamza Ali',
            age: 21,
            course: 'Software Engineering',
        },
        {
            id: 4,
            name: 'Sara Ahmed',
            age: 19,
            course: 'Information Technology',
        },
    ];


    // GET
    getAllStudents() {
        return this.students;
    }

    // GET
    getStudentById(id: number) {
        const student = this.students.find((student) => (
            student.id === id
        ));

        if (!student) {
            throw new NotFoundException("Student is missing!");
        }

        return student;
    }

    //  POST 
    createStudent(data: { name: string; age: number, course: string }) {
        const newStudent = {
            id: Date.now(),
            ...data
        }

        this.students.push(newStudent);

        return newStudent;
    }


    // PUT
    updateAllFields(id: number, data: { name: string, age: number, course: string }) {
        const index = this.students.findIndex((student) => student.id === id);
        if (index !== -1) {
            this.students[index] = { id, ...data };
        } else {
            throw new NotFoundException("Student not found!");
        }


        return this.students[index];
    }


    // PATCH    
    patchStudent(id: number, data: Partial<{ name: string, age: number, course: string }>) {
        const student = this.getStudentById(id);
        return Object.assign(student, data);
    }


    // DELETE 
    deleteStudent(id: number) {
        const index = this.students.findIndex((student) => student.id === id);
        let deletedStudent;
        //  const student = this.students.filter(student => student.id !== id); //this also deleted student using filter
        if (index !== -1) {
             deletedStudent =  this.students.splice(index,1);
        } else {
            throw new NotFoundException("Student not found!");
        }

        return {message: "Student Deleted", student: deletedStudent}; 
    }

}
