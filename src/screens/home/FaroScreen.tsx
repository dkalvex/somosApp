import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors, spacing } from '../../theme';

export const FaroScreen: React.FC = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Icon name="lighthouse-on" size={64} color={colors.brownLight} />
      <Text variant="headlineMedium" style={styles.title}>
        {t('home.faroComingSoon')}
      </Text>
      <Text variant="bodyLarge" style={styles.description}>
        {t('home.faroDescription')}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  title: {
    color: colors.cream,
    fontWeight: '700',
    letterSpacing: 1,
  },
  description: {
    color: colors.olive,
    textAlign: 'center',
  },
});
