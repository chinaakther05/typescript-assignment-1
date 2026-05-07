

const filterEvenNumbers = (numbers: number[]): number[] =>{
    const result: number[] = [];
     for (const num of numbers){
        if (num % 2 === 0){
            result.push(num);
        }
     }
     return result
}

 


const reverseString = (str: string): string =>{
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i --){
        reversed += str[i]
    }
    return reversed
}




type StringOrNumber = string | number;

const checkType = (input: StringOrNumber): string =>{
    if(typeof input === 'string'){
        return "String";

    } else {
        return "Number"
    }
}

const getProperty = <T, X extends keyof T>(obj: T, key: X) => {
    return obj[key];
};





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



 

const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  
  const result = arr1.filter((element) => {
    return arr2.includes(element);
  });

  return result;
};





