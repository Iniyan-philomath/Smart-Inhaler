require("./server/db");
const Notification = require("./server/models/Notification");
const Alarm = require("./server/models/Alarm");

async function cleanup() {
  const notifs = await Notification.deleteMany({});
  const alarms = await Alarm.deleteMany({});
  console.log(`Deleted ${notifs.deletedCount} notifications and ${alarms.deletedCount} alarms`);
  process.exit(0);
}

cleanup();
