import { AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';
import TodoItem from './components/TodoItem/TodoItem';
import AddTodoForm from './components/AddTodoForm/AddTodoForm';
import { useTodoStore } from './store/todoStore';
import './App.css';

function App() {
  const { todos, addTodo, deleteTodo, toggleTodo, updateTodo } = useTodoStore();

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [todos]);

  return (
    <div className="app">
      <header className="header">
        <h1>📝 Мой Умный Список Дел</h1>
        <p className="stats">
          Всего: {stats.total} | Выполнено: {stats.completed} | Осталось: {stats.pending}
        </p>
      </header>

      <main className="main">
        <AddTodoForm onAdd={addTodo} />

        {todos.length === 0 ? (
          <p className="empty">Список дел пуст. Добавьте первую задачу!</p>
        ) : (
          <ul className="todoList">
            <AnimatePresence>
              {todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onDelete={deleteTodo}
                  onToggle={toggleTodo}
                  onUpdate={updateTodo}
                />
              ))}
            </AnimatePresence>
          </ul>
        )}
      </main>

      <footer className="footer">
        <p>Используется: React, Zustand, Framer Motion, CSS Modules</p>
      </footer>
    </div>
  );
}

export default App;