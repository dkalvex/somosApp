import React from 'react';
import { StyleSheet, View, Linking } from 'react-native';
import { Card, IconButton, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { SocialLink } from '../../types/church';
import { spacing, colors } from '../../theme';

const PLATFORM_ICONS: Record<string, string> = {
  instagram: 'instagram',
  youtube: 'youtube',
  facebook: 'facebook',
  twitter: 'twitter',
  tiktok: 'music-note',
  website: 'web',
};

interface SocialLinksRowProps {
  links: SocialLink[];
}

export const SocialLinksRow: React.FC<SocialLinksRowProps> = ({ links }) => {
  const { t } = useTranslation();

  const handlePress = (url: string) => {
    Linking.openURL(url).catch(() => {});
  };

  return (
    <Card style={styles.card}>
      <Card.Title title={t('church.socialMedia')} />
      <Card.Content>
        <View style={styles.row}>
          {links.map(link => (
            <View key={link.platform} style={styles.linkItem}>
              <IconButton
                icon={PLATFORM_ICONS[link.platform] || 'link'}
                mode="contained"
                size={24}
                onPress={() => handlePress(link.url)}
                style={styles.iconButton}
              />
              <Text variant="labelSmall" numberOfLines={1} style={styles.label}>
                {link.label}
              </Text>
            </View>
          ))}
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
  },
  linkItem: {
    alignItems: 'center',
    width: 72,
  },
  iconButton: {
    backgroundColor: colors.primaryLight,
  },
  label: {
    marginTop: spacing.xs,
    textAlign: 'center',
    color: colors.textSecondary,
  },
});
