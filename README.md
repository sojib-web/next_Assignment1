1.What is the use of the keyof keyword in TypeScript? Provide an example.

Ans: keyof keyword ব্যবহার করা হয় কোনো object type-এর property names বের করার জন্য।
interface User {
name: string;
age: number;
email: string;
}

type UserKeys = keyof User;
// UserKeys type = "name" | "age" | "email"

function getProperty(user: User, key: UserKeys) {
return user[key];
}

const user1: User = { name: "Sojib", age: 22, email: "sojib@example.com" };
console.log(getProperty(user1, "email")); // "sojib@example.com"

2.What is the use of enums in TypeScript? Provide an example of a numeric and string enum.

Ans: Enums হলো এমন একটি feature যা related constants-এর একটি set group করার জন্য ব্যবহৃত হয়।

এগুলো code readability এবং maintainability বাড়ায়।

Magic numbers বা strings সরাসরি কোডে ব্যবহার না করে, enum ব্যবহার করলে safe ও structured হয়।
