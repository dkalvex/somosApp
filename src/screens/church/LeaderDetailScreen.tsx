import React, { useEffect } from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ChurchStackParamList } from '../../navigation/types';
import { useChurchStore } from '../../stores/useChurchStore';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { colors, spacing } from '../../theme';

type Props = NativeStackScreenProps<ChurchStackParamList, 'LeaderDetail'>;

export const LeaderDetailScreen: React.FC<Props> = ({ route }) => {
  const { leaderId } = route.params;
  const { i18n, t } = useTranslation();
  const { selectedLeader, selectLeader } = useChurchStore();

  useEffect(() => {
    selectLeader(leaderId);
  }, [leaderId, selectLeader]);

  if (!selectedLeader) {
    return <LoadingSpinner />;
  }

  const isEn = i18n.language === 'en';

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: selectedLeader.imageUrl }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text variant="headlineMedium" style={styles.name}>
          {selectedLeader.name}
        </Text>
        <Text variant="titleMedium" style={styles.role}>
          {isEn ? selectedLeader.roleEn : selectedLeader.role}
        </Text>
        <Text variant="titleSmall" style={styles.bioLabel}>
          {t('church.bio')}
        </Text>
        <Text variant="bodyLarge" style={styles.bio}>
          {isEn ? selectedLeader.bioEn : selectedLeader.bio}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: spacing.lg,
  },
  name: {
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  role: {
    color: colors.secondary,
    marginBottom: spacing.lg,
  },
  bioLabel: {
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  bio: {
    lineHeight: 26,
    color: colors.textSecondary,
  },
});
