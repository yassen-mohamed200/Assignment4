//Assignment 4
//Part1:Simple CRUD Operations Using Express.js:
const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const port = 3000;
const filePath = path.resolve("./users.json");
let users = JSON.parse(fs.readFileSync(filePath, { encoding: "utf-8" }));
app.use(express.json());
//1. Create an API that adds a new user to your users stored in a JSON file.
app.post("/user", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((value) => email === value.email);
  if (user) {
    return res.status(409).json({ message: "User already exists" });
  }
  users.push(req.body);
  fs.writeFileSync(filePath, JSON.stringify(users));
  return res.status(201).json({ message: "User created successfully" });
});
//2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params.
app.patch("/user/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;
  const user = users.find((value) => id === value.id);
  if (!user) {
    return res.status(404).json({ message: "User id not found" });
  }
  if (name) {
    user.name = name;
  }
  if (email) {
    user.email = email;
  }
  if (age) {
    user.age = age;
  }
  fs.writeFileSync(filePath, JSON.stringify(users));
  return res.status(200).json({ message: "User updated successfully" });
});
//3. Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params.
app.delete("/user/:id{/:age}", (req, res) => {
  const { id, age } = req.params;
  const checkAge = users.find((value) => age == value.age);
  const userIndex = users.findIndex((value) => id == value.id);
  if (userIndex === -1) {
    return res.status(404).json({ message: "User id not found" });
  }
  if (age && !checkAge) {
    return res
      .status(404)
      .json({ message: "User with specified age not found" });
  }
  users.splice(userIndex, 1);
  fs.writeFileSync(filePath, JSON.stringify(users));
  return res.status(200).json({ message: "User deleted successfully" });
});
//4. Create an API that gets a user by their name. The name will be provided as a query parameter.
app.get("/user/:name", (req, res) => {
  const { name } = req.params;
  const user = users.find((value) => name === value.name);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.status(200).json(user);
});
//5. Create an API that gets all users from the JSON file.
app.get("/users", (req, res) => {
  return res.status(200).json(users);
});
//6. Create an API that filters users by minimum age.
app.get("/user/filter/:age", (req, res) => {
  const { age } = req.params;
  const filterMinAge = users.filter((value) => value.age <= age);
  if (filterMinAge.length === 0) {
    return res.status(404).json({ message: "No users found with given age" });
  }
  return res.status(200).json(filterMinAge);
});
//7. Create an API that gets User by ID.
app.get("/userid/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find((value) => id == value.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.status(200).json(user);
});
app.all("/*dummy", (req, res) => {
  res.status(404).json({ message: "Invalid URL or method" });
});
app.listen(port, () => {
  console.log(`Server is running on port :: ${port}`);
});
