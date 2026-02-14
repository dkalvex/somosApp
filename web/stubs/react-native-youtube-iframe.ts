import React from 'react';

interface YoutubePlayerProps {
  videoId?: string;
  height?: number;
  play?: boolean;
  webViewProps?: any;
  onChangeState?: (state: string) => void;
}

const YoutubePlayer = (props: YoutubePlayerProps) => {
  const { videoId, height = 300 } = props;

  return React.createElement('iframe', {
    width: '100%',
    height,
    src: `https://www.youtube.com/embed/${videoId}?autoplay=0`,
    frameBorder: '0',
    allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
    allowFullScreen: true,
    style: { borderRadius: 8 },
  });
};

export default YoutubePlayer;
