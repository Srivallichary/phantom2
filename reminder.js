function scheduleReminder(hour, minute, message) {
  const now = new Date();
  const reminder = new Date();

  reminder.setHours(hour);
  reminder.setMinutes(minute);
  reminder.setSeconds(0);

  if (reminder < now) {
    reminder.setDate(reminder.getDate() + 1);
  }

  const delay = reminder - now;

  setTimeout(() => {
    showNotification(message);
  }, delay);
}
if (Notification.permission !== "granted") {
  Notification.requestPermission();
}
function showNotification(message) {
  if (Notification.permission === "granted") {
    new Notification("SilentSave Reminder 🌱", {
      body: message,
      icon: "https://cdn-icons-png.flaticon.com/512/728/728093.png"
    });
  }
}