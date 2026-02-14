import React from 'react';
import { View } from 'react-native';

const WebView = (props: any) => {
  if (props.source?.uri) {
    return React.createElement('iframe', {
      src: props.source.uri,
      style: { width: '100%', height: '100%', border: 'none' },
    });
  }
  return React.createElement(View, props);
};

export default WebView;
export { WebView };
