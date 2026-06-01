import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
    THEME: '@todo_theme',
    USER: '@todo_user',
    TODOS: '@todo_todos',
} as const;

export const saveTheme = async (theme: 'light' | 'dark'): Promise<void> => {
    try {
        AsyncStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
        console.error('Failed to save theme to disk:', error);
    }
};

export const getTheme = async (): Promise<'light' | 'dark' | null> => {
    try {
        const theme = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
        return (theme === 'light' || theme === 'dark') ? theme : null;
    } catch (error) {
        return null;
    }
};

interface User {
    id: string,
    username: string,
}

export interface Todo {
    id: string,
    name: string,
    completed: boolean,
    createdAt: number, // unix timestamp
}

export const saveTodos = async (todos: Todo[]): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
    } catch (error) {
        console.error("Failed to save todos to disk:", error);
    }
}

export const getTodos = async (): Promise<Todo[]> => {
    try {
        const todos = await AsyncStorage.getItem(STORAGE_KEYS.TODOS);
        if (todos) {
            return JSON.parse(todos);
        }
        return [];
    } catch (error) {
        console.error("Failed to fetch todos from disk:", error)
        return [];
    }
}

export const saveUser = async (user: User): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
        console.error("Failed to save user to disk:", error);
    }
}

export const getUser = async (): Promise<User | null> => {
    try {
        const user = await AsyncStorage.getItem(STORAGE_KEYS.USER);
        if (user) {
            return JSON.parse(user);
        }
        return null;
    } catch (error) {
        return null;
    }
}

export const clearAuthStorage = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEYS.USER);
    } catch (error) {
        console.error("Failed to clear user from disk:", error);
    }
}