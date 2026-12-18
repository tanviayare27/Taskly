
import { useEffect, useState } from "react";

function Dashboard({ user, onProfileUpdate }) {
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showProfile, setShowProfile] = useState(false);
  const [profileName, setProfileName] = useState(user.name);
  const [profileEmail, setProfileEmail] = useState(user.email);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  
  const fetchProfile = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/profile",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load profile");
    }

    setProfileName(data.name);
    setProfileEmail(data.email);

  } catch (error) {
    setMessage(error.message);
  }
};
const handleUpdateProfile = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/profile",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          name: profileName,
          email: profileEmail
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Profile update failed");
    }

    // Update user details in App.jsx and localStorage
    onProfileUpdate(data.user);

    setMessage("Profile updated successfully!");
  } catch (error) {
    setMessage(error.message);
  }
};
const handleChangePassword = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/change-password",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          currentPassword,
          newPassword
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Password change failed");
    }

    setMessage("Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");

  } catch (error) {
    setMessage(error.message);
  }
};
  const fetchTasks = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/tasks", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load tasks");
      }

      setTasks(data);
    } catch (error) {
      setMessage(error.message);
    }
  };
  const handleAddTask = async (e) => {
  e.preventDefault();
  setMessage("");

  try {
    const response = await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify({
        title,
        description,
        priority,
        dueDate
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to add task");
    }

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setMessage("Task added successfully!");

    fetchTasks();
  } catch (error) {
    setMessage(error.message);
  }
};
const handleDeleteTask = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/tasks/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to delete task");
    }

    setMessage("Task deleted successfully!");
    fetchTasks();
  } catch (error) {
    setMessage(error.message);
  }
};
const handleCompleteTask = async (task) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/tasks/${task._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          completed: !task.completed
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to update task");
    }

    setMessage("Task status updated!");
    fetchTasks();
  } catch (error) {
    setMessage(error.message);
  }
};
const handleEditTask = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      `http://localhost:5000/api/tasks/${editingTask._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          title,
          description,
          priority,
          dueDate
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to edit task");
    }

    setEditingTask(null);
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setMessage("Task updated successfully!");

    fetchTasks();
  } catch (error) {
    setMessage(error.message);
  }
};
const pendingCount = tasks.filter(
  (task) => !task.completed
).length;

const completedCount = tasks.filter(
  (task) => task.completed
).length;

const overdueCount = tasks.filter(
  (task) =>
    !task.completed && new Date(task.dueDate) < new Date()
).length;

const upcomingCount = tasks.filter(
  (task) =>
    !task.completed && new Date(task.dueDate) >= new Date()
).length;
const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesStatus =
    filterStatus === "All" ||
    (filterStatus === "Completed" && task.completed) ||
    (filterStatus === "Pending" && !task.completed);

  return matchesSearch && matchesStatus;
});

  useEffect(() => {
    fetchTasks();
  }, []);
  if (showProfile) {
  return (
    <div className="profile-page">
      <button onClick={() => setShowProfile(false)}>
        ← Back to Dashboard
      </button>

      <div className="profile-section">
        <h2>My Profile</h2>

        <label>Name</label>
        <input
          type="text"
          value={profileName}
          onChange={(e) => setProfileName(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          value={profileEmail}
          onChange={(e) => setProfileEmail(e.target.value)}
        />

        <button onClick={handleUpdateProfile}>
          Save Changes
        </button>

        <h3>Change Password</h3>

        <form onSubmit={handleChangePassword}>
          <label>Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            required
          />

          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            required
          />

          <button type="submit">Change Password</button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      <button onClick={() => {
  setShowProfile(true);
  fetchProfile();
}}>
  My Profile
</button>
      <div className="task-overview">
  <div>
    <h3>{pendingCount}</h3>
    <p>Pending</p>
  </div>

  <div>
    <h3>{completedCount}</h3>
    <p>Completed</p>
  </div>

  <div>
    <h3>{overdueCount}</h3>
    <p>Overdue</p>
  </div>

  <div>
    <h3>{upcomingCount}</h3>
    <p>Upcoming</p>
  </div>
</div>
      <h2>My Tasks</h2>
      <input
  type="text"
  placeholder="Search tasks..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

<select
  value={filterStatus}
  onChange={(e) => setFilterStatus(e.target.value)}
>
  <option value="All">All Tasks</option>
  <option value="Pending">Pending</option>
  <option value="Completed">Completed</option>
</select>
      <form onSubmit={editingTask ? handleEditTask : handleAddTask}>
  <input
    type="text"
    placeholder="Task Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    required
  />

  <textarea
    placeholder="Task Description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />

  <select
    value={priority}
    onChange={(e) => setPriority(e.target.value)}
  >
    <option value="Low">Low Priority</option>
    <option value="Medium">Medium Priority</option>
    <option value="High">High Priority</option>
  </select>

  <input
    type="datetime-local"
    value={dueDate}
    onChange={(e) => setDueDate(e.target.value)}
    required
  />

  <button type="submit">
  {editingTask ? "Update Task" : "Add Task"}
</button>
</form>

      {message && <p>{message}</p>}

      <div className="task-list">
      {filteredTasks.length === 0 ? (
        <p>No tasks yet. Start by adding your first task!</p>
      ) : (
        filteredTasks.map((task) => (
          <div className="task-card" key={task._id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Priority: {task.priority}</p>
            <p>Status: {task.completed ? "Completed" : "Pending"}</p>
            <button onClick={() => {
                setEditingTask(task);
                setTitle(task.title);
                setDescription(task.description || "");
                setPriority(task.priority);
                setDueDate(new Date(task.dueDate).toISOString().slice(0, 16));
            }}>
                Edit
            </button>
            <button onClick={() => handleDeleteTask(task._id)}>
                Delete
            </button>
            <button onClick={() => handleCompleteTask(task)}>
                {task.completed ? "Reopen Task" : "Mark as Completed"}
            </button>
          </div>
           
        ))
      )}
    </div>
    </div>
  );
}

export default Dashboard;
