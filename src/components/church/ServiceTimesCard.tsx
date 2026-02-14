import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { ServiceTime } from '../../types/church';
import { colors, spacing } from '../../theme';

interface ServiceTimesCardProps {
  serviceTimes: ServiceTime[];
}

export const ServiceTimesCard: React.FC<ServiceTimesCardProps> = ({ serviceTimes }) => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';

  return (
    <Card style={styles.card}>
      <Card.Title title={t('church.serviceTimes')} titleVariant="titleLarge" />
      <Card.Content>
        {serviceTimes.map(service => (
          <View key={service.id} style={styles.serviceRow}>
            <View style={styles.dayTime}>
              <Text variant="titleSmall" style={styles.day}>
                {isEn ? service.dayEn : service.day}
              </Text>
              <Text variant="bodyMedium" style={styles.time}>
                {service.time}
              </Text>
            </View>
            <Text variant="bodyMedium" style={styles.name}>
              {isEn ? service.nameEn : service.name}
            </Text>
          </View>
        ))}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
  },
  serviceRow: {
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  dayTime: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  day: {
    fontWeight: '600',
  },
  time: {
    color: colors.secondary,
    fontWeight: '600',
  },
  name: {
    color: colors.textSecondary,
  },
});
