import React from 'react';
import { StyleSheet, Linking, Platform } from 'react-native';
import { Card, Button, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { ChurchLocation } from '../../types/church';
import { colors, spacing } from '../../theme';

interface LocationMapCardProps {
  location: ChurchLocation;
}

export const LocationMapCard: React.FC<LocationMapCardProps> = ({ location }) => {
  const { t } = useTranslation();

  const openMaps = () => {
    const scheme = Platform.select({
      ios: `maps:0,0?q=${location.latitude},${location.longitude}`,
      android: `geo:${location.latitude},${location.longitude}?q=${location.latitude},${location.longitude}(${location.name})`,
    });
    if (scheme) {
      Linking.openURL(scheme);
    }
  };

  return (
    <Card style={styles.card}>
      <Card.Title title={t('church.location')} titleVariant="titleLarge" />
      <Card.Content>
        <Text variant="titleSmall" style={styles.name}>{location.name}</Text>
        <Text variant="bodyMedium" style={styles.address}>{location.address}</Text>
        <Text variant="bodyMedium" style={styles.city}>{location.city}</Text>
      </Card.Content>
      <Card.Actions>
        <Button
          mode="contained"
          icon="map-marker"
          onPress={openMaps}
          buttonColor={colors.primary}
        >
          {t('church.getDirections')}
        </Button>
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
  },
  name: {
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  address: {
    color: colors.textSecondary,
  },
  city: {
    color: colors.textTertiary,
    marginBottom: spacing.sm,
  },
});
