const notifee = {
  createChannel: async () => '',
  displayNotification: async () => '',
  cancelAllNotifications: async () => {},
  requestPermission: async () => ({ authorizationStatus: 1 }),
};

export const AndroidImportance = {
  DEFAULT: 3,
  HIGH: 4,
  LOW: 2,
  MIN: 1,
  NONE: 0,
};

export default notifee;
