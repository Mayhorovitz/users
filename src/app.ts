import express from "express";
import { UserService } from "./services/userService";
import { CreateUserRequest, UpdateUserRequest } from "./users/User";

const app = express();
const PORT = 3000;

app.use(express.json());

const userService = new UserService();

app.get("/", (req, res) => {
  res.json({ message: "User API is running!" });
});

// GET all users
app.get("/users", (req, res) => {
  const allUsers = userService.getAllUsers();
  res.json({
    message: "Users retrieved successfully",
    data: allUsers,
  });
});

// POST Create a new user
app.post("/users", (req, res) => {
  const { name, email, phone }: CreateUserRequest = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const newUser = userService.createUser({ name, email, phone });

  res.status(201).json({
    message: "User created successfully",
    data: newUser,
  });
});

// POST Create multiple users
app.post("/users/multiple", (req, res) => {
  const usersData: CreateUserRequest[] = req.body;
  const createdUsers = userService.createUsers(usersData);

  res.status(201).json({
    message: `${createdUsers.length} users created successfully`,
    data: createdUsers,
  });
});

// DELETE Delete user
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;

  const wasDeleted = userService.deleteUser(id);

  if (!wasDeleted) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json({
    message: "User deleted successfully",
  });
});

// GET user by ID
app.get("/users/:id", (req, res) => {
  const { id } = req.params;

  const user = userService.getUserById(id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json({
    message: "User retrieved successfully",
    data: user,
  });
});

//PUT update users name by name
app.put("/users/rename", (req, res) => {
  const { oldName, newName } = req.body;

  if (!oldName || !newName) {
    return res.status(400).json({
      message: "Both oldName and newName are required",
    });
  }

  const updatedUsers = userService.updateNameByOldName(oldName, newName);

  if (updatedUsers.length === 0) {
    return res.status(404).json({
      message: `No users found with name "${oldName}"`,
    });
  }

  res.json({
    message: `${updatedUsers.length} users renamed from "${oldName}" to "${newName}"`,
    data: updatedUsers,
  });
});

//PUT Update user
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const userData: UpdateUserRequest = req.body;

  const updatedUser = userService.updateUser(id, userData);

  if (!updatedUser) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json({
    message: "User updated successfully",
    data: updatedUser,
  });
});

// DELETE users by name
app.delete("/users", (req, res) => {
  const { nameQuery } = req.query;
  const name = nameQuery as string;

  if (!name) {
    return res.status(400).json({
      message: "Name query parameter is required",
    });
  }

  const deletedUsers = userService.deleteUsersByName(name);

  if (deletedUsers.length === 0) {
    return res.status(404).json({
      message: `No users found with name "${name}"`,
    });
  }

  res.json({
    message: `${deletedUsers.length} users with name "${name}" deleted successfully`,
    data: deletedUsers,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:3000`);
});
