import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import type { HomeStackParamList } from './types';
import { HomeScreen } from '../screens/home/HomeScreen';
import { SermonesScreen } from '../screens/home/SermonesScreen';
import { FaroScreen } from '../screens/home/FaroScreen';
import { VideoPlayerScreen } from '../screens/home/VideoPlayerScreen';
import { PostDetailScreen } from '../screens/home/PostDetailScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export const HomeStackNavigator: React.FC = () => {
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.cream,
        headerTitleStyle: { fontWeight: '600' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Sermones"
        component={SermonesScreen}
        options={{ title: t('home.sermones') }}
      />
      <Stack.Screen
        name="Faro"
        component={FaroScreen}
        options={{ title: t('home.faroTitle') }}
      />
      <Stack.Screen
        name="VideoPlayer"
        component={VideoPlayerScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
      <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{ title: t('home.postDetail') }}
      />
    </Stack.Navigator>
  );
};
