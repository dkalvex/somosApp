import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '../../theme';

export const PrivacyPolicyScreen: React.FC = () => {
  const { t } = useTranslation();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text variant="bodySmall" style={styles.updated}>
        {t('privacy.lastUpdated')}
      </Text>
      <Text variant="bodyLarge" style={styles.paragraph}>
        {t('privacy.intro')}
      </Text>

      <Text variant="titleMedium" style={styles.heading}>
        {t('privacy.dataCollection')}
      </Text>
      <Text variant="bodyLarge" style={styles.paragraph}>
        {t('privacy.dataCollectionDesc')}
      </Text>

      <Text variant="titleMedium" style={styles.heading}>
        {t('privacy.thirdParty')}
      </Text>
      <Text variant="bodyLarge" style={styles.paragraph}>
        {t('privacy.thirdPartyDesc')}
      </Text>

      <Text variant="titleMedium" style={styles.heading}>
        {t('privacy.notifications')}
      </Text>
      <Text variant="bodyLarge" style={styles.paragraph}>
        {t('privacy.notificationsDesc')}
      </Text>

      <Text variant="titleMedium" style={styles.heading}>
        {t('privacy.contact')}
      </Text>
      <Text variant="bodyLarge" style={styles.paragraph}>
        {t('privacy.contactDesc')}
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  updated: {
    color: colors.textTertiary,
    marginBottom: spacing.lg,
  },
  heading: {
    fontWeight: '600',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  paragraph: {
    lineHeight: 24,
    color: colors.textSecondary,
  },
});
