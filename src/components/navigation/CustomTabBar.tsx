import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HomeIcon, ChurchIcon, SettingsIcon } from './TabIcons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TAB_BAR_HEIGHT = 65;
const BUBBLE_SIZE = 56;
const CURVE_HEIGHT = 30;

const TAB_COLOR = '#292929';
const ACTIVE_ICON_COLOR = '#FFFFFF';
const INACTIVE_ICON_COLOR = '#666666';

const icons = [HomeIcon, ChurchIcon, SettingsIcon];

export const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const tabWidth = SCREEN_WIDTH / state.routes.length;

  const activeIndex = state.index;
  const activeCenterX = tabWidth * activeIndex + tabWidth / 2;

  // Build the curved path for the tab bar background
  const curveRadius = 34;
  const barTop = CURVE_HEIGHT;
  const barLeft = 0;
  const barRight = SCREEN_WIDTH;

  // The curve dips up around the active tab
  const cx = activeCenterX;
  const curveStart = cx - curveRadius - 12;
  const curveEnd = cx + curveRadius + 12;

  const pathD = [
    `M ${barLeft} ${barTop + 16}`,
    `Q ${barLeft} ${barTop}, ${barLeft + 16} ${barTop}`,
    `L ${Math.max(curveStart, 16)} ${barTop}`,
    // Curve up to bubble
    `C ${cx - curveRadius} ${barTop}, ${cx - curveRadius} ${0}, ${cx} ${0}`,
    // Curve back down
    `C ${cx + curveRadius} ${0}, ${cx + curveRadius} ${barTop}, ${Math.min(curveEnd, barRight - 16)} ${barTop}`,
    `L ${barRight - 16} ${barTop}`,
    `Q ${barRight} ${barTop}, ${barRight} ${barTop + 16}`,
    `L ${barRight} ${barTop + TAB_BAR_HEIGHT + insets.bottom}`,
    `L ${barLeft} ${barTop + TAB_BAR_HEIGHT + insets.bottom}`,
    'Z',
  ].join(' ');

  return (
    <View style={[styles.container, { height: TAB_BAR_HEIGHT + CURVE_HEIGHT + insets.bottom }]}>
      <Svg
        width={SCREEN_WIDTH}
        height={TAB_BAR_HEIGHT + CURVE_HEIGHT + insets.bottom}
        style={StyleSheet.absoluteFill}
      >
        <Path d={pathD} fill={TAB_COLOR} />
      </Svg>

      {/* Tab buttons */}
      <View style={[styles.tabsRow, { top: CURVE_HEIGHT, height: TAB_BAR_HEIGHT }]}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const IconComponent = icons[index];

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          if (isFocused) {
            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                activeOpacity={0.8}
                style={[styles.tab, { width: tabWidth }]}
              >
                <View style={styles.activeBubble}>
                  <IconComponent size={26} color={ACTIVE_ICON_COLOR} />
                </View>
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.6}
              style={[styles.tab, { width: tabWidth }]}
            >
              <IconComponent size={22} color={INACTIVE_ICON_COLOR} />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabsRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeBubble: {
    width: BUBBLE_SIZE,
    height: BUBBLE_SIZE,
    borderRadius: BUBBLE_SIZE / 2,
    backgroundColor: '#292929',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -CURVE_HEIGHT - 8,
  },
});
