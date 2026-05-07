// problem 1

const filterEvenNumbers = (numbers: number[]): number[] =>{
    const result: number[] = [];
     for (const num of numbers){
        if (num % 2 === 0){
            result.push(num);
        }
     }
     return result
}

 console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

// problem 2



const reverseString = (str: string): string =>{
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i --){
        reversed += str[i]
    }
    return reversed
}
console.log(`"${reverseString("typescript")}"`);

//problem 3

type StringOrNumber = string | number;

const checkType = (input: StringOrNumber): string =>{
    if(typeof input === 'string'){
        return "String";

    } else {
        return "Number"
    }
}
console.log(checkType('hjgjhkg'))
console.log(checkType(22))

//problem 4

const getProperty = <T, X extends keyof T>(obj: T, key: X) => {
    return obj[key];
};

const user = {
    id: 1,
    name: "John Doe",
    age: 21 
};

console.log(getProperty(user,"age"));


//problem 5
interface Book{
    title: string;
    author:string;
    publishedYear: number
};

const toggleReadStatus = (book : Book) =>{
    return{
        ...book,
        isRead: true
    };
};

const myBook = { 
    title: "TypeScript Guide",
     author: "Jane Doe",
      publishedYear: 2024 
    };

    console.log(toggleReadStatus(myBook));

   
   // Problem 6

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        
        return `\"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}\"`;
    }
}


const student = new Student("Alice", 20, "A");
console.log(student.getDetails()); 




// Problem 7

const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  
  const result = arr1.filter((element) => {
    return arr2.includes(element);
  });

  return result;
};


const arrayA = [1, 2, 3, 4, 5];
const arrayB = [3, 4, 5, 6, 7];

console.log(getIntersection(arrayA, arrayB)); 
