import { create } from 'zustand';

const initialTodos = [
  { id: 1, text: 'Изучить React', completed: true },
  { id: 2, text: 'Сделать ToDo приложение', completed: false },
  { id: 3, text: 'Развернуть проект на Vercel', completed: false },
];

export const useTodoStore = create((set) => ({
  todos: initialTodos,
  addTodo: (text) =>
    set((state) => ({
      todos: [...state.todos, { id: Date.now(), text, completed: false }],
    })),
  deleteTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    })),
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    })),
  updateTodo: (id, newText) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      ),
    })),
}));