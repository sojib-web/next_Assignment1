function formatValue(
  vaLue: string | number | boolean
): string | number | boolean {
  if (typeof vaLue === "string") {
    return vaLue.toUpperCase();
  }
  if (typeof vaLue === "number") {
    return vaLue * 10;
  }
  if (typeof vaLue === "boolean") {
    return !vaLue;
  }
  return vaLue;
}

// console.log(formatValue("sojib"));
// console.log(formatValue(10));
// console.log(formatValue(true));
// console.log(formatValue(false));

function getLength(value: string | any[]): number {
  if (typeof value === "string") {
    return value.length;
  }
  if (Array.isArray(value)) {
    return value.length;
  }

  return 0;
}

// console.log(getLength("Hello"));
// console.log(getLength(["a", "b", "c"]));
// console.log(getLength([1, 2, 3, 4, 5]));
// console.log(getLength(["d d"]));
// console.log(getLength([]));

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

// const person1 = new Person("Sojib", 22);
// console.log(person1.getDetails());

// const person2 = new Person("Md Saifan Islam Saihan", 26);
// console.log(person2.getDetails());

type Item = {
  title: string;
  rating: number;
};

function filterByRating(items: Item[]): Item[] {
  return items.filter((item) => item.rating >= 4);
}

const products: Item[] = [
  { title: "Product A", rating: 5 },
  { title: "Product B", rating: 3 },
  { title: "Product C", rating: 4.5 },
  { title: "Product D", rating: 2 },
  { title: "Product E", rating: 3.5 },
];

// console.log(filterByRating(products));

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(users: User[]): User[] {
  return users.filter((user) => user.isActive === true);
}

const userList: User[] = [
  { id: 1, name: "John Doe", email: "john@example.com", isActive: true },
  { id: 2, name: "Alice", email: "alice@example.com", isActive: false },
  { id: 3, name: "Mark", email: "mark@example.com", isActive: false },
];

// console.log(filterActiveUsers(userList));

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): void {
  const availability = book.isAvailable ? "Yes" : "No";

  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
}

const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};

// printBookDetails(myBook);

function getUniqueValues(
  arr1: (string | number)[],
  arr2: (string | number)[]
): (string | number)[] {
  const result: (string | number)[] = [];

  // First array
  for (let i = 0; i < arr1.length; i++) {
    let exists = false;
    for (let j = 0; j < result.length; j++) {
      if (arr1[i] === result[j]) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      result[result.length] = arr1[i];
    }
  }

  // Second array
  for (let i = 0; i < arr2.length; i++) {
    let exists = false;
    for (let j = 0; j < result.length; j++) {
      if (arr2[i] === result[j]) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      result[result.length] = arr2[i];
    }
  }

  return result;
}

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];

// console.log(getUniqueValues(array1, array2));

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number; // optional
};

function calculateTotalPrice(products: Product[]): number {
  if (products.length === 0) return 0;

  return products
    .map((product) => {
      const discountMultiplier = product.discount
        ? (100 - product.discount) / 100
        : 1;
      return product.price * product.quantity * discountMultiplier;
    })
    .reduce((total, price) => total + price, 0);
}

const cart: Product[] = [
  { name: "Pen", price: 10, quantity: 2 },
  { name: "Notebook", price: 25, quantity: 3, discount: 10 },
  { name: "Bag", price: 50, quantity: 1, discount: 20 },
];

// console.log(calculateTotalPrice(cart));
// console.log(calculateTotalPrice([]));
