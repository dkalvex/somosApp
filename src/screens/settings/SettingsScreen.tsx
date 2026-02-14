import React from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import { List, Switch, Divider } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SettingsStackParamList } from '../../navigation/types';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { LanguagePicker } from '../../components/settings/LanguagePicker';
import { cacheManager } from '../../services/cache/cacheManager';
import { colors, spacing } from '../../theme';

type NavProp = NativeStackNavigationProp<SettingsStackParamList, 'Settings'>;

export const SettingsScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavProp>();
  const {
    language,
    liveNotificationsEnabled,
    setLanguage,
    toggleLiveNotifications,
  } = useSettingsStore();

  const handleClearCache = async () => {
    await cacheManager.clearAll();
    Alert.alert(t('settings.cache'), t('settings.cacheCleared'));
  };

  return (
    <ScrollView style={styles.container}>
      <List.Section>
        <List.Subheader>{t('settings.notifications')}</List.Subheader>
        <List.Item
          title={t('settings.liveNotifications')}
          description={t('settings.liveNotificationsDesc')}
          left={props => <List.Icon {...props} icon="bell" />}
          right={() => (
            <Switch
              value={liveNotificationsEnabled}
              onValueChange={toggleLiveNotifications}
              color={colors.primary}
            />
          )}
        />
      </List.Section>

      <Divider />

      <List.Section>
        <List.Subheader>{t('settings.language')}</List.Subheader>
        <LanguagePicker language={language} onLanguageChange={setLanguage} />
      </List.Section>

      <Divider />

      <List.Section>
        <List.Subheader>{t('settings.cache')}</List.Subheader>
        <List.Item
          title={t('settings.clearCache')}
          description={t('settings.clearCacheDesc')}
          left={props => <List.Icon {...props} icon="delete" />}
          onPress={handleClearCache}
        />
      </List.Section>

      <Divider />

      <List.Section>
        <List.Subheader>{t('settings.about')}</List.Subheader>
        <List.Item
          title={t('settings.privacyPolicy')}
          left={props => <List.Icon {...props} icon="shield-lock" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => navigation.navigate('PrivacyPolicy')}
        />
        <List.Item
          title={t('settings.aboutApp')}
          left={props => <List.Icon {...props} icon="information" />}
          right={props => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => navigation.navigate('AboutApp')}
        />
      </List.Section>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
