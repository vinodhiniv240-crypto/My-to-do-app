import React, { useState } from 'react';

// Predefined user data
const user = {
  username: 'Vinodhini',  // You can change this as you want
  password: 'mypassword',
  age: 20,
};

const App = () => {
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [todoText, setTodoText] = useState('');
  const [todos, setTodos] = useState([]);
  const [message, setMessage] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const handleLogin = () => {
    if (
      usernameInput === user.username &&
      passwordInput === user.password
    ) {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Failed to login ❌');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsernameInput('');
    setPasswordInput('');
    setMessage('');
    setTodos([]);
    setSelectedDate('');
  };

  const handleAddTodo = () => {
    if (todoText.trim()) {
      setTodos([...todos, { text: todoText, completed: false }]);
      setTodoText('');
    }
  };

  const handleToggleComplete = (index) => {
    const updatedTodos = todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);

    const allCompleted = updatedTodos.length > 0 && updatedTodos.every(todo => todo.completed);
    setMessage(allCompleted ? 'Good job! 🎉' : 'Bad job! ⚠️');
  };

  const handleDeleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>My Todo App</h1>

      {!isAuthenticated ? (
        <div style={styles.loginContainer}>
          <h2>Login</h2>
          <input
            type="text"
            placeholder="Username"
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            style={{ ...styles.input, marginTop: 10 }}
          />
          <button onClick={handleLogin} style={styles.loginButton}>
            Login
          </button>
          {loginError && <p style={styles.error}>{loginError}</p>}
        </div>
      ) : (
        <div>
          <button onClick={handleLogout} style={styles.logoutButton}>
            Logout
          </button>

          {/* User info */}
          <div style={styles.userInfo}>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Password:</strong> {user.password}</p>
            <p><strong>Age:</strong> {user.age} years old</p>
          </div>

          {/* Calendar */}
          <div style={{ marginBottom: 20 }}>
            <label htmlFor="calendar"><strong>Select a Date:</strong> </label>
            <input
              id="calendar"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{ padding: '8px', borderRadius: 5, border: '1px solid #ccc' }}
            />
            {selectedDate && (
              <p>Selected Date: <strong>{selectedDate}</strong></p>
            )}
          </div>

          {/* Todo input */}
          <div style={styles.todoForm}>
            <input
              type="text"
              value={todoText}
              onChange={(e) => setTodoText(e.target.value)}
              style={styles.input}
              placeholder="Add a new todo"
            />
            <button onClick={handleAddTodo} style={styles.addButton}>
              Add Todo
            </button>
          </div>

          {/* Todo list */}
          <ul style={styles.todoList}>
            {todos.map((todo, index) => (
              <li key={index} style={styles.todoItem}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(index)}
                  style={styles.checkbox}
                />
                <span
                  style={{
                    ...styles.todoText,
                    textDecoration: todo.completed ? 'line-through' : 'none',
                  }}
                >
                  {todo.text} {todo.completed ? '🎉' : '⚠️'}
                </span>
                <button
                  onClick={() => handleDeleteTodo(index)}
                  style={styles.deleteButton}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

          {/* Feedback */}
          {message && <p style={styles.feedbackMessage}>{message}</p>}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 500,
    margin: 'auto',
    padding: '20px',
    backgroundColor: '#f4f4f9',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  loginContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 8,
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
  input: {
    width: '100%',
    maxWidth: 300,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    border: '1px solid #ccc',
    fontSize: 16,
  },
  loginButton: {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: 5,
    cursor: 'pointer',
    fontSize: 16,
  },
  error: {
    color: 'red',
    marginTop: 10,
    fontWeight: 'bold',
  },
  logoutButton: {
    marginBottom: 20,
    backgroundColor: '#ff4d4d',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    cursor: 'pointer',
    borderRadius: '5px',
  },
  userInfo: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 5,
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  todoForm: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: 20,
  },
  addButton: {
    padding: '8px 15px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: 5,
    cursor: 'pointer',
  },
  todoList: {
    listStyleType: 'disc',
    paddingLeft: 20,
    margin: 0,
  },
  todoItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: '10px 0',
    padding: 5,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  checkbox: {
    marginRight: 10,
  },
  todoText: {
    flexGrow: 1,
  },
  deleteButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#ff4d4d',
  },
  feedbackMessage: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
  },
};

export default App;
