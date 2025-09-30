const todokey = "reactTodo";    // local storage key

export const getLocalTasks = () => {
  try {
    const saved = localStorage.getItem(todokey);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Error parsing tasks from localStorage:", error);
    return [];
  }
};


export const saveLocalTasks = (tasks) => {
  if (Array.isArray(tasks)) {
    localStorage.setItem(todokey, JSON.stringify(tasks));
  }
};