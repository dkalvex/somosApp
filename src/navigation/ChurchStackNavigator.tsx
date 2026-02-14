import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import type { ChurchStackParamList } from './types';
import { ChurchInfoScreen } from '../screens/church/ChurchInfoScreen';
import { LeaderDetailScreen } from '../screens/church/LeaderDetailScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<ChurchStackParamList>();

export const ChurchStackNavigator: React.FC = () => {
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="ChurchInfo"
        component={ChurchInfoScreen}
        options={{ title: t('church.title') }}
      />
      <Stack.Screen
        name="LeaderDetail"
        component={LeaderDetailScreen}
        options={{ title: '' }}
      />
    </Stack.Navigator>
  );
};
