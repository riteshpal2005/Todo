import { useState, useEffect } from 'react';
import { getTodos, saveTodos, Todo } from '../utils/storageHelpers';

export const useTodoStorage = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadInitialData = async () => {
            const savedTodos = await getTodos();
            setTodos(savedTodos);
            setIsLoading(false);
        };
        loadInitialData();
    }, []);

    const addTodo = async (name: string) => {
        const newtodo: Todo = {
            id: Date.now().toString(),
            name,
            completed: false,
            createdAt: Date.now(),
        };

        const updatedTodos = [...todos, newtodo];
        setTodos(updatedTodos);
        saveTodos(updatedTodos).catch(console.error);
    };

    const toggleTodo = async (id: string) => {
        const updatedTodos = todos.map(todo => {
            if (todo.id === id) {
                return {
                    ...todo,
                    completed: !todo.completed,
                };
            } else {
                return todo;
            }
        });
        setTodos(updatedTodos);
        saveTodos(updatedTodos).catch(console.error);
    }

    const deleteTodo = async (id: string) => {
        const updatedTodos = todos.filter(todo => todo.id !== id);
        setTodos(updatedTodos);
        saveTodos(updatedTodos).catch(console.error); 
    }

    const refreshTodos = async () => {
        const savedTodos = await getTodos();
        setTodos(savedTodos);
    }

    return {
        todos,
        isLoading,
        addTodo,
        toggleTodo,
        deleteTodo,
        refreshTodos,
    };
};