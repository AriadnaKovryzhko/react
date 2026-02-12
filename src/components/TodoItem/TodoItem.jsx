import { motion } from 'framer-motion';
import { useState, memo, useCallback } from 'react';
import styles from './TodoItem.module.css';

const TodoItem = memo(({ todo, onDelete, onToggle, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = useCallback(() => {
    if (editText.trim()) {
      onUpdate(todo.id, editText);
    }
    setIsEditing(false);
  }, [editText, onUpdate, todo.id]);

  return (
    <motion.li
      className={styles.item}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 100 }}
      layout
    >
      <div className={styles.content}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className={styles.checkbox}
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            autoFocus
            className={styles.editInput}
          />
        ) : (
          <span
            className={`${styles.text} ${todo.completed ? styles.completed : ''}`}
            onDoubleClick={() => setIsEditing(true)}
          >
            {todo.text}
          </span>
        )}
      </div>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={styles.deleteBtn}
        onClick={() => onDelete(todo.id)}
      >
        ×
      </motion.button>
    </motion.li>
  );
});

export default TodoItem;