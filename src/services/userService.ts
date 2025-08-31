import { User, CreateUserRequest, UpdateUserRequest } from "../users/User";
import { users, generateId } from "../users/Users";

export class UserService {
  getAllUsers(): User[] {
    return users;
  }

  getUserById(id: string): User | undefined {
    return users.find((user) => user.id === id);
  }
  //Create new user
  createUser(userData: CreateUserRequest): User {
    const newUser: User = {
      id: generateId(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
    };

    users.push(newUser);
    return newUser;
  }
  //Create multiple users
  createUsers(usersData: CreateUserRequest[]): User[] {
    const createdUsers: User[] = [];

    usersData.forEach((userData) => {
      const newUser: User = {
        id: generateId(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
      };

      users.push(newUser);
      createdUsers.push(newUser);
    });

    return createdUsers;
  }
  //Update user data
  updateUser(id: string, userData: UpdateUserRequest): User | null {
    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      return null;
    }

    const updatedUser: User = {
      ...users[userIndex],
      ...userData,
    };

    users[userIndex] = updatedUser;
    return updatedUser;
  }
  //Update users name
  updateNameByOldName(oldName: string, newName: string): User[] {
    const updatedUsers: User[] = [];

    users.forEach((user, index) => {
      if (user.name === oldName) {
        const updatedUser: User = {
          ...user,
          name: newName,
        };
        users[index] = updatedUser;
        updatedUsers.push(updatedUser);
      }
    });

    return updatedUsers;
  }

  //Delete user by ID
  deleteUser(id: string): boolean {
    const userIndex = users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      return false;
    }

    users.splice(userIndex, 1);
    return true;
  }

  //Delete users by name
  deleteUsersByName(name: string): User[] {
    const deletedUsers: User[] = [];

    for (let i = users.length - 1; i >= 0; i--) {
      if (users[i].name === name) {
        const deletedUser = users.splice(i, 1)[0];
        deletedUsers.unshift(deletedUser);
      }
    }

    return deletedUsers;
  }

  //Delete all users array
  deleteAllUsers(): void {
    users.length = 0;
  }
}
