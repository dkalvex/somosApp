import React, { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { ChurchStackParamList } from '../../navigation/types';
import { useChurchStore } from '../../stores/useChurchStore';
import { ServiceTimesCard } from '../../components/church/ServiceTimesCard';
import { LocationMapCard } from '../../components/church/LocationMapCard';
import { MissionVisionCard } from '../../components/church/MissionVisionCard';
import { LeaderCard } from '../../components/church/LeaderCard';
import { ContactInfoCard } from '../../components/church/ContactInfoCard';
import { SocialLinksRow } from '../../components/church/SocialLinksRow';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { spacing } from '../../theme';

type NavProp = NativeStackNavigationProp<ChurchStackParamList, 'ChurchInfo'>;

export const ChurchInfoScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavProp>();
  const { churchInfo, isLoading, loadChurchInfo } = useChurchStore();

  useEffect(() => {
    loadChurchInfo();
  }, [loadChurchInfo]);

  if (isLoading || !churchInfo) {
    return <LoadingSpinner />;
  }

  const handleLeaderPress = (leaderId: string) => {
    navigation.navigate('LeaderDetail', { leaderId });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <ServiceTimesCard serviceTimes={churchInfo.serviceTimes} />
      <LocationMapCard location={churchInfo.location} />
      <MissionVisionCard
        mission={churchInfo.mission}
        missionEn={churchInfo.missionEn}
        vision={churchInfo.vision}
        visionEn={churchInfo.visionEn}
      />

      {churchInfo.leaders.map(leader => (
        <LeaderCard
          key={leader.id}
          leader={leader}
          onPress={() => handleLeaderPress(leader.id)}
        />
      ))}

      <ContactInfoCard location={churchInfo.location} />
      <SocialLinksRow links={churchInfo.socialLinks} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
});
