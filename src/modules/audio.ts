export interface AudioControllerOptions {
  src: string;
  volume: number;
  loop: boolean;
  ariaLabel: string;
  toggleButton: HTMLButtonElement;
}

export interface AudioController {
  playFromGesture: () => void;
  toggle: () => void;
  isPlaying: () => boolean;
  destroy: () => void;
}

function clampVolume(value: number): number {
  if (!Number.isFinite(value)) {
    return 0.4;
  }
  return Math.min(1, Math.max(0, value));
}

export function createAudioController(
  options: AudioControllerOptions,
): AudioController {
  const { src, volume, loop, ariaLabel, toggleButton } = options;

  const audio = new Audio(src);
  audio.preload = 'metadata';
  audio.loop = loop;
  audio.volume = clampVolume(volume);

  let playing = false;
  let userPaused = false;
  let unavailable = false;
  let resumeOnVisible = false;

  // Keep aria-label constant while aria-pressed conveys on/off state to screen readers
  toggleButton.setAttribute('aria-label', ariaLabel);

  const syncButton = (): void => {
    toggleButton.setAttribute('aria-pressed', String(playing));
    toggleButton.disabled = unavailable;
    toggleButton.dataset.unavailable = String(unavailable);
  };

  const attemptPlay = (): void => {
    if (unavailable) {
      return;
    }

    const playResult = audio.play();
    if (playResult && typeof playResult.then === 'function') {
      playResult
        .then(() => {
          playing = true;
          syncButton();
        })
        .catch(() => {
          // Autoplay or missing audio file is handled silently without breaking card flow
          playing = false;
          syncButton();
        });
    } else {
      playing = !audio.paused;
      syncButton();
    }
  };

  const playFromGesture = (): void => {
    if (unavailable || userPaused || playing) {
      return;
    }
    attemptPlay();
  };

  const toggle = (): void => {
    if (unavailable) {
      return;
    }

    if (playing) {
      audio.pause();
      playing = false;
      userPaused = true;
      resumeOnVisible = false;
      syncButton();
      return;
    }

    userPaused = false;
    attemptPlay();
  };

  const handleVisibilityChange = (): void => {
    if (document.hidden) {
      resumeOnVisible = playing && !userPaused;
      if (playing) {
        audio.pause();
        playing = false;
        syncButton();
      }
      return;
    }

    if (resumeOnVisible && !userPaused && !unavailable) {
      resumeOnVisible = false;
      attemptPlay();
    }
  };

  const handleAudioError = (): void => {
    unavailable = true;
    playing = false;
    resumeOnVisible = false;
    syncButton();
  };

  const handleAudioPause = (): void => {
    if (!document.hidden && playing) {
      playing = false;
      syncButton();
    }
  };

  syncButton();

  toggleButton.addEventListener('click', toggle);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  audio.addEventListener('error', handleAudioError);
  audio.addEventListener('pause', handleAudioPause);

  return {
    playFromGesture,
    toggle,
    isPlaying: () => playing,
    destroy: () => {
      audio.pause();
      toggleButton.removeEventListener('click', toggle);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      audio.removeEventListener('error', handleAudioError);
      audio.removeEventListener('pause', handleAudioPause);
    },
  };
}
