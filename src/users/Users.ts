import { User } from "./User";

export let users: User[] = [];

let currentId = 0;
export const generateId = () => (++currentId).toString();
