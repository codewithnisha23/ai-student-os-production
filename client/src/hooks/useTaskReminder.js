import { useEffect } from "react";
import axios from "axios";

export default function useTaskReminder() {
  useEffect(() => {
    const token = localStorage.getItem("token");

    const checkTasks = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/tasks",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        const pending = res.data.filter(t => !t.completed);

        if (pending.length > 0) {
          // 🔔 browser notification
          if (Notification.permission === "granted") {
            new Notification("Pending Tasks!", {
              body: `${pending.length} tasks remaining`
            });
          }

          // popup
          console.log("Pending tasks:", pending.length);
        }
      } catch {}
    };

    Notification.requestPermission();

    const interval = setInterval(checkTasks, 30000);

    return () => clearInterval(interval);
  }, []);
}