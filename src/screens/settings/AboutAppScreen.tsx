import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '../../theme';

export const AboutAppScreen: React.FC = () => {
  const { t } = useTranslation();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text variant="headlineLarge" style={styles.appName}>
          Somos Iglesia
        </Text>
        <Text variant="bodyMedium" style={styles.version}>
          {t('settings.version')} 1.0.0
        </Text>
      </View>

      <Text variant="bodyLarge" style={styles.description}>
        {t('settings.appDescription')}
      </Text>

      <Text variant="bodyMedium" style={styles.footer}>
        {t('settings.developedWith')}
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
    alignItems: 'center',
    paddingTop: spacing.xxl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  appName: {
    fontWeight: '700',
    color: colors.primary,
  },
  version: {
    color: colors.textTertiary,
    marginTop: spacing.xs,
  },
  description: {
    textAlign: 'center',
    lineHeight: 24,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  footer: {
    color: colors.textTertiary,
    marginTop: spacing.xxl,
  },
});
