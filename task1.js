class Person {
    constructor(firstName, lastName, age) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }
    sayHello() { //метод в прототипе
        console.log(`Hello ${this.firstName} ${this.lastName}`);        
    }
}

class Student {
    constructor(name, courses, grades) {
        this.name = name;
        this.courses = [];
        this.grades = [];
    }

    isValidNumericData(num) {
        return Number.isFinite(num) && num <= 100 && num >= 0;
    }

    isValidStringData(str) {        
        return typeof str === 'string' && str.trim().length > 0;
    }

    addCourse(course) {
        if (!this.isValidStringData(course)) {
            console.log("Invalid input data! Please, try again.");
            return false;            
        }
        const formattedCourseName = course.trim().toLowerCase();
        if (this.courses.some(oldCourse => oldCourse.toLowerCase() === formattedCourseName)) {
            return false;
        }
        this.courses.push(course);
        return true;
    }

    addGrade(grade) {
        if (!this.isValidNumericData(grade)) {
            console.log("Invalid input data! Please, try again.");
            return false;
        }
        this.grades.push(grade);
        return true;
    }
}


const student = new Student("Student1");
console.log(student);
console.log(student.addCourse("Web"));
console.log(student.addCourse("Basic Programming"));
console.log(student);
console.log(student.addCourse("Basic Programming"));
console.log(student.addGrade(99));
console.log(student.addGrade(80));
console.log(student);
console.log(student.addCourse("web"));
console.log(student.courses);
console.log(student.addCourse(123));
console.log(student.courses);