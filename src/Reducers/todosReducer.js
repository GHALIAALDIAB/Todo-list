import { v4 as uuidv4 } from "uuid";
import Todo from "../components/Todo";
export default function reducer(currentTodo, action) {
    switch (action.type) {
        case "added": {
            const newTodo = {
                id: uuidv4(),
                title: action.payload.newTitle,
                details: "",
                isCompleted: false,
            };
            const updatedTodos = [...currentTodo, newTodo];
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return updatedTodos;

        }
        default: {
            throw Error("unKnown Action" + action.type)
        }
        case "updated": {
            const updatedTodos = currentTodo.map((t) => {
                if (t.id === action.payload.updatedTodo.id) {
                    return action.payload.updatedTodo;
                } else {
                    return t;
                }
            });
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return updatedTodos;
        }
        case "deleted": {
            const updatedTodos = currentTodo.filter(
                (t) => t.id !== action.payload.deletedTodoId
            );
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return updatedTodos;

        }

        case "get": {
            const storedTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
            return storedTodos;

        }
        case "toggledCompleted": {
            const updatedTodos = currentTodo.map((t) =>
                t.id === action.payload.id ? { ...t, isCompleted: !t.isCompleted } : t
            );
            localStorage.setItem("todos", JSON.stringify(updatedTodos));
            return updatedTodos;


        }

    }
}
