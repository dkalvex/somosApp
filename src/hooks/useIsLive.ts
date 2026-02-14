import { useEffect } from 'react';
import { useYouTubeStore } from '../stores/useYouTubeStore';
import { POLL_INTERVAL } from '../utils/constants';

export const useIsLive = () => {
  const liveVideo = useYouTubeStore(s => s.liveVideo);
  const checkLive = useYouTubeStore(s => s.checkLive);

  useEffect(() => {
    checkLive();
    const interval = setInterval(checkLive, POLL_INTERVAL.FOREGROUND);
    return () => clearInterval(interval);
  }, [checkLive]);

  return {
    isLive: liveVideo !== null,
    liveVideo,
  };
};
