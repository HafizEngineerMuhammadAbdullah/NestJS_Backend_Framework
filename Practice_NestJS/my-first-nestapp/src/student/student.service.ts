// Injectable lets NestJS create this class and provide it to other classes,
// such as StudentController, through dependency injection.
import { Injectable, NotFoundException } from '@nestjs/common';

// @Injectable() marks StudentService as a class NestJS can manage and inject.
@Injectable()
export class StudentService {
 
    // `private` means this property is only accessible inside StudentService.
    // TypeScript infers an array of student-shaped objects from these examples.
    // Each object has numeric `id` and `age` fields and string `name` and `course` fields.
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

    // Return the in-memory array. Because this is a normal array, changes made
    // by the other methods remain here while this application process is running.
    getAllStudents() {
        return this.students;
    }

    // `id: number` is a TypeScript parameter type: callers should pass a number.
    getStudentById(id: number) {
        // Array.find checks items in order and returns the first matching item,
        // or undefined if none matches. The arrow function is the check for each item.
        const student = this.students.find((student) => (
            // `===` compares both value and type, so 2 is not equal to "2".
            student.id === id
        ));

        // `!student` is true when find returned undefined. Nest turns this
        // exception into an HTTP 404 response by default.
        if (!student) {
            throw new NotFoundException("Student is missing!");
        }

        return student;
    }

    // The object type says which fields the caller must provide and their types:
    // `string` is text; `number` is a numeric value (for example, age: 20).
    createStudent(data: { name: string; age: number, course: string }) {
        // Date.now() returns the current time in milliseconds as a number.
        // `...data` is object spread: it copies data's fields into this new object.
        // Example: { id: 5, ...{ name: 'Lee' } } becomes { id: 5, name: 'Lee' }.
        const newStudent = {
            id: Date.now(),
            ...data
        }

        // Array.push adds the new object to the end of the students array.
        this.students.push(newStudent);

        return newStudent;
    }

    // PUT replaces all editable fields. The `data` type therefore requires all
    // three fields: name, age, and course.
    updateAllFields(id: number, data: { name: string, age: number, course: string }) {
        // findIndex returns the matching item's position, or -1 when not found.
        const index = this.students.findIndex((student) => student.id === id);
        if (index !== -1) {
            // Replace the object at that position; keep its id and copy in all new fields.
            this.students[index] = { id, ...data };
        } else {
            throw new NotFoundException("Student not found!");
        }

        // Return the replaced object so the controller can send it in the response.
        return this.students[index];
    }

    // PATCH changes only supplied fields. Partial<T> makes every property of T
    // optional, so data may contain only { name: 'New name' }, for example.
    patchStudent(id: number, data: Partial<{ name: string, age: number, course: string }>) {
        // Reuse the lookup so a missing id raises the same 404 exception.
        const student = this.getStudentById(id);
        // Object.assign(target, source) copies source properties onto target.
        // Example: Object.assign({ name: 'A', age: 20 }, { age: 21 })
        // changes and returns that same first object as { name: 'A', age: 21 }.
        // Here student is the target and data is the partial update, so the stored
        // object itself is modified; fields omitted from data stay unchanged.
        return Object.assign(student, data);
    }

    // DELETE removes the student with the given numeric id.
    deleteStudent(id: number) {
        // Find the position so splice can remove exactly one array element.
        const index = this.students.findIndex((student) => student.id === id);
        // This variable will hold the array of removed student objects returned by splice.
        let deletedStudent;

        // filter could create a new array without this id, but it does not change
        // the original array unless that new array is assigned back to this.students.
        // const remainingStudents = this.students.filter((student) => student.id !== id);
        if (index !== -1) {
            // splice(index, 1) mutates the original array by removing one item.
            // It returns an array of removed items, even when only one is removed.
// In JavaScript (and TypeScript), splice() returns a new array containing the elements that were removed—or an empty array ([]) if no elements were removed. [1] (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice?googsrc=ai-uk), [2] (https://www.freecodecamp.org/news/javascript-splice-how-to-use-the-splice-js-array-method/?googsrc=ai-uk), [3] (https://www.geeksforgeeks.org/typescript/typescript-array-splice-method/?googsrc=ai-uk)
// Keep in mind that splice() also changes the original array in place (it doesn't return the updated original array). [1] (https://www.freecodecamp.org/news/javascript-splice-how-to-use-the-splice-js-array-method/?googsrc=ai-uk), [2] (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice?googsrc=ai-uk)

// Quick Example

// javascript
// const fruits = ['apple', 'banana', 'cherry', 'date'];
// const removed = fruits.splice(1, 2, 'mango');

// // removed -> ['banana', 'cherry']
// // fruits  -> ['apple', 'mango', 'date']
// Use code with caution.

// Key Cases

// • Elements removed: Returns an array of just the deleted items, in order.
// • Only inserting items (deleteCount is 0): Returns [].
// • No deleteCount passed: Removes everything from start to the end of the array and returns those removed elements. [1] (https://www.youtube.com/watch?v=C4ZeCG6bef0&t=10&googsrc=ai-uk), [2] (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice?googsrc=ai-uk), [3] (https://www.freecodecamp.org/news/javascript-splice-how-to-use-the-splice-js-array-method/?googsrc=ai-uk), [4] (https://www.geeksforgeeks.org/typescript/typescript-array-splice-method/?googsrc=ai-uk)
// For full details, check the MDN Array.prototype.splice() reference. [1] (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice?googsrc=ai-uk)
// Were you asking about JavaScript/TypeScript, or a different language or tool (like Perl, R, or video editing)? Let me know so I can give you the exact behaviour for what you're using.

            deletedStudent = this.students.splice(index, 1);
        } else {
            throw new NotFoundException("Student not found!");
        }

        // Return an object with two properties: a string message and the array
        // containing the deleted student. The controller sends this as JSON.
        return { message: "Student Deleted", student: deletedStudent };
    }
}
