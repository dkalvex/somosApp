import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Video = (props: any) => {
  return React.createElement(View, { style: styles.container },
    React.createElement(Text, { style: styles.text }, 'Video not available on web')
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    height: 200,
  },
  text: {
    color: '#fff',
  },
});

export default Video;
