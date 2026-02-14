import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MapView = (props: any) => {
  return React.createElement(View, { style: [styles.container, props.style] },
    React.createElement(Text, { style: styles.text }, 'Map view - Open in app for full experience')
  );
};

const Marker = (_props: any) => null;

MapView.Marker = Marker;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
    height: 200,
    borderRadius: 8,
  },
  text: {
    color: '#666',
  },
});

export default MapView;
export { Marker };
