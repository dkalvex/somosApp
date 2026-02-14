import React from 'react';
import { StyleSheet, Linking } from 'react-native';
import { Card, List } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { ChurchLocation } from '../../types/church';
import { colors } from '../../theme';

interface ContactInfoCardProps {
  location: ChurchLocation;
}

export const ContactInfoCard: React.FC<ContactInfoCardProps> = ({ location }) => {
  const { t } = useTranslation();

  return (
    <Card style={styles.card}>
      <Card.Title title={t('church.contact')} titleVariant="titleLarge" />
      <Card.Content>
        <List.Item
          title={t('church.call')}
          description={location.phone}
          left={props => <List.Icon {...props} icon="phone" />}
          onPress={() => Linking.openURL(`tel:${location.phone}`)}
        />
        <List.Item
          title={t('church.email')}
          description={location.email}
          left={props => <List.Icon {...props} icon="email" />}
          onPress={() => Linking.openURL(`mailto:${location.email}`)}
        />
        <List.Item
          title={t('church.website')}
          description={location.website}
          left={props => <List.Icon {...props} icon="web" />}
          onPress={() => Linking.openURL(location.website)}
        />
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
  },
});
