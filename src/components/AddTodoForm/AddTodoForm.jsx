import { useState, memo } from 'react';
import styles from './AddTodoForm.module.css';

const AddTodoForm = memo(({ onAdd }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Что нужно сделать?"
        className={styles.input}
      />
      <button type="submit" className={styles.button}>
        Добавить
      </button>
    </form>
  );
});

export default AddTodoForm;