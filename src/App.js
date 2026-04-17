import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://task-manager-backend-env.eba-etpewczm.eu-north-1.elasticbeanstalk.com/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [dark, setDark] = useState(false);

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
  try {
    if (!title.trim()) return;

    const res = await axios.post(API, {
      title: title.trim(),
    });

    console.log("Added:", res.data);

    setTitle("");
    fetchTasks();
  } catch (err) {
    console.error("ADD FAILED:", err.response?.data || err.message);
  }
};

  const deleteTask = async (id) => {
  try {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  } catch (err) {
    console.error("Delete failed:", err);
  }
};

const startEdit = (task) => {
  setEditingId(task.id);   // or task._id (check your backend)
  setEditText(task.title);
};

  const saveEdit = async (id) => {
  try {
    await axios.patch(`${API}/${id}`, {
      title: editText,
    });

    setEditingId(null);
    setEditText("");
    fetchTasks();
  } catch (err) {
    console.error("Edit failed:", err);
  }
};

 const toggleTask = async (id) => {
  try {
    await axios.patch(`${API}/${id}/toggle`);
    fetchTasks();
  } catch (err) {
    console.error("Toggle failed:", err);
  }
};

useEffect(() => {
  document.body.style.backgroundColor = dark ? "#121212" : "#ffffff";
  document.body.style.color = dark ? "#ffffff" : "#000000";
}, [dark]);

  return (
    <div style={{ ...styles.container, background: "transparent", color: dark ? "#fff" : "#000" }}>
      
      <button onClick={() => setDark(!dark)} style={styles.toggle}>
        {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <h1>✨ Task Manager</h1>

      <div style={styles.inputContainer}>
        <input
          style={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a task..."
        />
        <button style={styles.addBtn} onClick={addTask}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              ...styles.card,
              background: dark ? "#1e1e1e" : "#f9f9f9",
            }}
          >
            {editingId === task.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(task.id)}>Save</button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.title}
                </span>

                <div>
                   <button onClick={() => toggleTask(task.id)} style={styles.doneBtn}>
                        {task.completed ? "Undo" : "Done"}
                   </button>

                   <button onClick={() => startEdit(task)} style={styles.editBtn}>
                      Edit
                   </button>

                   <button onClick={() => deleteTask(task.id)} style={styles.deleteBtn}>
                     Delete
                   </button>
                 </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "10px",
    transition: "0.3s",
  },
  toggle: {
    marginBottom: "10px",
    padding: "5px 10px",
    cursor: "pointer",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  doneBtn: {
  padding: "6px 12px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#4CAF50", // green
  color: "white",
  cursor: "pointer",
  marginRight: "6px",
},

undoBtn: {
  padding: "6px 12px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#9e9e9e", // gray
  color: "white",
  cursor: "pointer",
  marginRight: "6px",
},

editBtn: {
  padding: "6px 12px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#ff9800", // orange
  color: "white",
  cursor: "pointer",
  marginRight: "6px",
},

deleteBtn: {
  padding: "6px 12px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#f44336", // red
  color: "white",
  cursor: "pointer",
},
  
  button: {
  padding: "6px 12px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  marginRight: "5px",
 },

  list: {
    listStyle: "none",
    padding: 0,
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
  },

};
export default App;
