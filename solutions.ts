// Problem ----> 1

type filterEven = Array<number>;
const filterEvenNumbers = (arr: filterEven) => {
  let newArray = [];

  for (let i = 1; i <= arr.length; i++) {
    if (i % 2 == 0) {
      newArray.push(i);
    }
  }
  return newArray;
};
const result1 = filterEvenNumbers([12, 3, 4, 34, 7, 89]);
// console.log(result1);

// problem ----> 2

const reverseString = (str: string) => {
  const newStr = str.split("").reverse().join("");
  return newStr;
};
const result2 = reverseString("typescript");
// console.log(result2)

// problem->>>>>> 3
type StringNumber = string | number;
const StringOrNumber = (value: StringNumber) => {
  if (typeof value === "string") {
    return "String";
  } else if (typeof value === "number") {
    return "Number";
  }
};
const result3 = StringOrNumber("Mehad");
// console.log(result3)

// problem --->>>> 4



const user = { id: 1, name: "John Doe", age: 21 };

const getProperty=<T>(value:T,key:keyof T)=>{
  return value[key]
}

const result4=getProperty(user,"id")
// console.log(result4)


// problem ----> 5
interface Book {
  title:string;
  author:string;
  publishedYear:number
}

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

const toggleReadStatus=(value:Book)=>{
  return{
    ...value,
    isRead:true
  }
}
const result5=toggleReadStatus(myBook);
// console.log(result5)



// problem --->> 6
class Person{
  name:string;
  age:number;
  constructor(name:string,age:number){
    this.name=name,
    this.age=age
  }
}
class Student extends Person {
  grade: string;
  constructor(name: string, age: number, grade: string) {
    super(name, age);

    this.grade = grade;
  }
  getDetails() {
    return console.log(
      `"Name :${this.name}, Age :${this.age}, grade : ${this.grade}"`,
    );
  }
}

const student=new Student("Alice",20,"A")
// student.getDetails()


// problem ---> 7 
type Arr1=Array<number>
type Arr2=Array<number>
const getIntersection=(arr1:Arr1,arr2:Arr2)=>{
  let newArr:number[]=[]
  for(let i=1;i<=arr1.length;i++){
    for(let j=i;j<=arr2.length;){
      console.log(i,j)
    }
  }

}
// const result7 = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);