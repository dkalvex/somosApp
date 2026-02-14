const BackgroundFetch = {
  configure: async () => 0,
  finish: (_taskId: string) => {},
  start: async () => 0,
  stop: async () => 0,
  STATUS_RESTRICTED: 0,
  STATUS_DENIED: 1,
  STATUS_AVAILABLE: 2,
};

export default BackgroundFetch;
