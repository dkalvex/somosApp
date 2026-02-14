import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { Leader } from '../../types/church';
import { CachedImage } from '../common/CachedImage';
import { colors, spacing, borderRadius } from '../../theme';

interface LeaderCardProps {
  leader: Leader;
  onPress: () => void;
}

export const LeaderCard: React.FC<LeaderCardProps> = ({ leader, onPress }) => {
  const { i18n } = useTranslation();
  const isEn = i18n.language === 'en';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={styles.container}>
        <CachedImage uri={leader.imageUrl} style={styles.image} />
        <View style={styles.info}>
          <Text variant="titleMedium" style={styles.name}>
            {leader.name}
          </Text>
          <Text variant="bodyMedium" style={styles.role}>
            {isEn ? leader.roleEn : leader.role}
          </Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  name: {
    fontWeight: '600',
  },
  role: {
    color: colors.textSecondary,
  },
  arrow: {
    fontSize: 24,
    color: colors.textTertiary,
    paddingRight: spacing.sm,
  },
});
