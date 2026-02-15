import React from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  ImageSourcePropType,
} from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../navigation/types';
import type { RootTabParamList } from '../../navigation/types';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { colors } from '../../theme';

const logo = require('../../assets/images/logo.png');
const sermonesImg = require('../../assets/images/sermones.jpg');
const faroImg = require('../../assets/images/faro.jpg');
const eventosImg = require('../../assets/images/eventos.jpg');

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

type NavProp = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackParamList, 'Home'>,
  BottomTabNavigationProp<RootTabParamList>
>;

interface HeroCardProps {
  image: ImageSourcePropType;
  label: string;
  onPress: () => void;
}

const HeroCard: React.FC<HeroCardProps> = ({ image, label, onPress }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={onPress}
    activeOpacity={0.85}
  >
    <Image source={image} style={styles.cardImage} resizeMode="cover" />
    <View style={styles.cardOverlay} />
    <Text variant="displaySmall" style={styles.cardLabel}>
      {label}
    </Text>
  </TouchableOpacity>
);

export const HomeScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavProp>();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Logo Header */}
      <View style={styles.logoContainer}>
        <Image source={logo} style={styles.logo} resizeMode="contain" />
      </View>

      {/* Three Hero Cards */}
      <View style={styles.cardsContainer}>
        <HeroCard
          image={sermonesImg}
          label={t('home.sermones')}
          onPress={() => navigation.navigate('Sermones')}
        />
        <HeroCard
          image={faroImg}
          label={t('home.faro')}
          onPress={() => navigation.navigate('Faro')}
        />
        <HeroCard
          image={eventosImg}
          label={t('home.eventos')}
          onPress={() => navigation.navigate('ChurchTab', { screen: 'ChurchInfo' })}
        />
      </View>
    </View>
  );
};

// Cards fill available space below logo and above tab bar
const LOGO_AREA_HEIGHT = 100;
const TAB_BAR_HEIGHT = 50;
const CARD_HEIGHT = (SCREEN_HEIGHT - LOGO_AREA_HEIGHT - TAB_BAR_HEIGHT) / 3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  logoContainer: {
    alignItems: 'center',
    height: LOGO_AREA_HEIGHT,
    justifyContent: 'center',
  },
  logo: {
    height: 80,
    width: 200,
  },
  cardsContainer: {
    flex: 1,
  },
  card: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  cardImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  cardLabel: {
    color: colors.cream,
    fontWeight: '300',
    letterSpacing: 6,
    textTransform: 'uppercase',
    fontSize: 32,
  },
});
