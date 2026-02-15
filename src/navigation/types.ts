import type { NavigatorScreenParams } from '@react-navigation/native';

export type HomeStackParamList = {
  Home: undefined;
  Sermones: undefined;
  Faro: undefined;
  VideoPlayer: { videoId: string; title: string };
  PostDetail: { postId: string };
};

export type ChurchStackParamList = {
  ChurchInfo: undefined;
  LeaderDetail: { leaderId: string };
};

export type SettingsStackParamList = {
  Settings: undefined;
  PrivacyPolicy: undefined;
  AboutApp: undefined;
};

export type RootTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  ChurchTab: NavigatorScreenParams<ChurchStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

// Helper for useNavigation typing
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootTabParamList {}
  }
}
