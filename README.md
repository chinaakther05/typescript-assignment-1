# TypeScript Assignment - Milestone 1

This project contains solutions for the Level 2 Milestone 1 Assignment. It includes 7 coding problems and 2 technical blog posts, all implemented using TypeScript to ensure strict typing and code quality.

---

## 🚀 Problems and Solutions

### Problem 1: Filter Even Numbers
A function that takes an array of numbers and returns only the even numbers.
```typescript
const filterEvenNumbers = (numbers: number[]): number[] => {
    return numbers.filter(num => num % 2 === 0);
};
Problem 2: Reverse String
A function that takes a string and returns it reversed.

TypeScript
const reverseString = (str: string): string => {
    return str.split("").reverse().join("");
};
Problem 3: Type Guard
A function that checks if the input is a string or a number using a Type Guard.

TypeScript
type StringOrNumber = string | number;

const checkType = (input: StringOrNumber): string => {
    if (typeof input === "string") {
        return "String";
    } else {
        return "Number";
    }
};
Problem 4: Generic Function with Constraints
A generic function to safely access a property from an object while ensuring the key exists.

TypeScript
const getProperty = <T, X extends keyof T>(obj: T, key: X) => {
    return obj[key];
};
Problem 5: Interface and Object Transformation
Defining a Book interface and creating a function to toggle its read status.

TypeScript
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

const toggleReadStatus = (book: Book) => {
    return {
        ...book,
        isRead: true
    };
};
Problem 6: Class Inheritance (OOP)
Demonstrating Object-Oriented Programming with a Person parent class and a Student subclass.

TypeScript
class Person {
    constructor(public name: string, public age: number) {}
}

class Student extends Person {
    constructor(name: string, age: number, public grade: string) {
        super(name, age);
    }

    getDetails(): string {
        return `\"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}\"`;
    }
}
Problem 7: Array Intersection
Finding common elements between two arrays using filter and includes.

TypeScript
const getIntersection = (a: number[], b: number[]): number[] => {
    return a.filter(x => b.includes(x));
};
📝 Technical Blog Posts
Blog 1: Pick and Omit: Smart Ways to Reuse Interfaces
In large projects, we often need only small parts of a large interface. Instead of rewriting code, TypeScript provides Pick and Omit to create specialized "slices" of a master interface.

Pick: Selects specific properties from an existing interface.

Omit: Removes specific properties and keeps everything else.

DRY Principle: These allow us to reuse a single source of truth, making maintenance easy and reducing duplication.

Blog 2: The Power of Generics: Reusable & Type-Safe Code
Generics are essentially "Type Variables." Just as we pass values to functions as arguments, Generics allow us to pass Types as arguments.

Reusability: Write one function that works for any data structure.

Strict Typing: Unlike any, Generics maintain a solid connection between the input and output types.

Scalability: It keeps your codebase robust as your data models evolve.

🛠️ Installation and Setup
Clone the repository.

Install TypeScript globally: npm install -g typescript

Compile the code: tsc solutions.ts

Run the code: node solutions.js