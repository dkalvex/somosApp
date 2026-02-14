import notifee, { AndroidImportance } from '@notifee/react-native';

const CHANNEL_ID = 'live-stream';

class NotificationService {
  private initialized = false;

  async init(): Promise<void> {
    if (this.initialized) {
      return;
    }

    await notifee.createChannel({
      id: CHANNEL_ID,
      name: 'Transmisiones en Vivo',
      description: 'Notificaciones cuando la iglesia transmite en vivo',
      importance: AndroidImportance.HIGH,
      sound: 'default',
    });

    this.initialized = true;
  }

  async showLiveNotification(videoId: string, title?: string): Promise<void> {
    await this.init();

    await notifee.displayNotification({
      title: 'Somos Iglesia EN VIVO',
      body: title || 'La iglesia esta transmitiendo en vivo ahora. Toca para ver.',
      android: {
        channelId: CHANNEL_ID,
        pressAction: { id: 'default' },
        smallIcon: 'ic_launcher',
      },
      data: { videoId, type: 'live' },
    });
  }

  async cancelAllNotifications(): Promise<void> {
    await notifee.cancelAllNotifications();
  }
}

export const notificationService = new NotificationService();
