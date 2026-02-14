import BackgroundFetch from 'react-native-background-fetch';
import { useYouTubeStore } from '../../stores/useYouTubeStore';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { notificationService } from '../notifications/notificationService';

export async function initBackgroundFetch(): Promise<void> {
  await BackgroundFetch.configure(
    {
      minimumFetchInterval: 15,
      stopOnTerminate: false,
      startOnBoot: true,
      enableHeadless: true,
    },
    async (taskId: string) => {
      const settings = useSettingsStore.getState();
      if (!settings.liveNotificationsEnabled) {
        BackgroundFetch.finish(taskId);
        return;
      }

      const store = useYouTubeStore.getState();
      const wasLive = store.liveVideo !== null;
      await store.checkLive();
      const nowLive = store.liveVideo !== null;

      if (!wasLive && nowLive && store.liveVideo) {
        await notificationService.showLiveNotification(
          store.liveVideo.id,
          store.liveVideo.snippet.title,
        );
      }

      BackgroundFetch.finish(taskId);
    },
    async (taskId: string) => {
      BackgroundFetch.finish(taskId);
    },
  );
}
