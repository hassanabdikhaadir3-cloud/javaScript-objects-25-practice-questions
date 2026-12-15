// JavaScript Objects - 25 Practice Questions and Answers

// 1. Create an object
const student = {
  name: "Ahmed",
  age: 20,
  city: "Mogadishu"
};
console.log(student);

// 2. Access object properties
console.log(student.name);

// 3. Add a new property
student.country = "Somalia";
console.log(student);

// 4. Update a property
student.age = 21;
console.log(student);

// 5. Delete a property
delete student.city;
console.log(student);

// 6. Check if property exists
console.log("name" in student);

// 7. Get object keys
console.log(Object.keys(student));

// 8. Get object values
console.log(Object.values(student));

// 9. Get object entries
console.log(Object.entries(student));

// 10. Create a person object
const person = {
  firstName: "Ali",
  lastName: "Hassan"
};
console.log(person.firstName + " " + person.lastName);

// 11. Object with a method
const car = {
  brand: "Toyota",
  start: function() {
    return "Car started";
  }
};
console.log(car.start());

// 12. Use this keyword
const user = {
  name: "Omar",
  greet: function() {
    return "Hello " + this.name;
  }
};
console.log(user.greet());

// 13. Nested objects
const employee = {
  name: "Mohamed",
  address: {
    city: "Mogadishu",
    country: "Somalia"
  }
};
console.log(employee.address.city);

// 14. Object inside an array
const students = [
  { name: "Ahmed", age: 20 },
  { name: "Amina", age: 22 }
];
console.log(students[0].name);

// 15. Loop through object
const book = {
  title: "JavaScript",
  author: "John",
  year: 2025
};
for (let key in book) {
  console.log(key, book[key]);
}

// 16. Object destructuring
const course = {
  subject: "JavaScript",
  duration: "3 months"
};
const { subject, duration } = course;
console.log(subject, duration);

// 17. Copy an object
const original = { name: "Ali", age: 25 };
const copy = { ...original };
console.log(copy);

// 18. Merge two objects
const first = { name: "Hassan" };
const second = { age: 24 };
const merged = { ...first, ...second };
console.log(merged);

// 19. Object property shorthand
const name = "Fatima";
const age = 22;
const personInfo = { name, age };
console.log(personInfo);

// 20. Object.freeze()
const settings = { theme: "dark" };
Object.freeze(settings);
console.log(settings);

// 21. Object.seal()
const profile = { name: "Abdi" };
Object.seal(profile);
profile.name = "Ahmed";
console.log(profile);

// 22. Check object length
const data = { a: 1, b: 2, c: 3 };
console.log(Object.keys(data).length);

// 23. Optional chaining
const customer = {
  name: "Ali",
  address: {
    city: "Hargeisa"
  }
};
console.log(customer.address?.city);

// 24. Computed property names
const property = "email";
const account = {
  [property]: "ali@example.com"
};
console.log(account.email);

// 25. Create a function that returns an object
function createStudent(name, age) {
  return {
    name: name,
    age: age
  };
}
console.log(createStudent("Ahmed", 20));
