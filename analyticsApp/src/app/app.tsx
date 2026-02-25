// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import  { useState, useMemo } from "react";
import "../styles.css";


const App = () => {
  const [activities, setActivities] = useState([
    "Logged in",
    "Viewed dashboard",
    "Updated profile",
  ]);

  const [darkMode, setDarkMode] = useState(false);

  const activityCount = useMemo(() => activities.length, [activities]);

  const token = localStorage.getItem("token");
  let payload: any = null;
  let tokenError = false;

  if (!token) tokenError = true;
  else {
    try {
      payload = JSON.parse(atob(token.split(".")[1]));
    } catch {
      tokenError = true;
    }
  }

  if (tokenError)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-2xl font-semibold">
        Unauthorized Access
      </div>
    );

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen p-8 bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            Welcome, {payload?.name}
          </h1>

          <div className="flex gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
            >
              Toggle Theme
            </button>

            <button
              onClick={logout}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow text-center">
            <h2 className="text-lg font-semibold mb-2">Total Activities</h2>
            <p className="text-4xl font-bold text-blue-500">
              {activityCount}
            </p>
          </div>
        </div>

        {/* Activity List */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Recent Activities
          </h2>

          <ul className="space-y-3">
            {activities.map((act, i) => (
              <li
                key={i}
                className="p-3 bg-gray-200 dark:bg-gray-700 rounded-lg"
              >
                {act}
              </li>
            ))}
          </ul>

          <button
            onClick={() =>
              setActivities([...activities, "Performed new action"])
            }
            className="mt-6 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          >
            Add Activity
          </button>
        </div>

      </div>
    </div>
  );
};

export default App;
