import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '../../theme';

interface MissionVisionCardProps {
  mission: string;
  missionEn: string;
  vision: string;
  visionEn: string;
}

export const MissionVisionCard: React.FC<MissionVisionCardProps> = ({
  mission,
  missionEn,
  vision,
  visionEn,
}) => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';

  return (
    <Card style={styles.card}>
      <Card.Title title={t('church.missionVision')} titleVariant="titleLarge" />
      <Card.Content>
        <Text variant="titleSmall" style={styles.label}>
          {t('church.mission')}
        </Text>
        <Text variant="bodyMedium" style={styles.text}>
          {isEn ? missionEn : mission}
        </Text>

        <Text variant="titleSmall" style={[styles.label, styles.visionLabel]}>
          {t('church.vision')}
        </Text>
        <Text variant="bodyMedium" style={styles.text}>
          {isEn ? visionEn : vision}
        </Text>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
  },
  label: {
    fontWeight: '600',
    color: colors.secondary,
    marginBottom: spacing.xs,
  },
  visionLabel: {
    marginTop: spacing.md,
  },
  text: {
    lineHeight: 22,
    color: colors.textSecondary,
  },
});
