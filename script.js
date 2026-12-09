const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const video = document.querySelector('.motion-video');
const motionStage = document.querySelector('[data-motion-stage]');
const motionControl = document.querySelector('[data-motion-control]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });
}

if (video && motionStage && motionControl) {
  const controlText = motionControl.querySelector('span');

  const setControlState = (paused) => {
    motionControl.setAttribute('aria-pressed', String(paused));
    motionControl.setAttribute('aria-label', paused ? 'Play background animation' : 'Pause background animation');
    controlText.textContent = paused ? 'Play motion' : 'Pause motion';
  };

  const playVideo = async () => {
    if (reducedMotion.matches) return;
    try {
      await video.play();
      motionStage.classList.add('is-playing');
      setControlState(false);
    } catch {
      motionStage.classList.remove('is-playing');
      motionControl.hidden = true;
    }
  };

  const usePoster = () => {
    video.pause();
    motionStage.classList.remove('is-playing');
    motionControl.hidden = reducedMotion.matches;
  };

  video.addEventListener('playing', () => motionStage.classList.add('is-playing'));
  video.addEventListener('error', usePoster);

  motionControl.addEventListener('click', () => {
    if (video.paused) playVideo();
    else {
      video.pause();
      setControlState(true);
    }
  });

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) usePoster();
    else {
      motionControl.hidden = false;
      playVideo();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
    else if (!motionControl.matches('[aria-pressed="true"]')) playVideo();
  });

  if (reducedMotion.matches) usePoster();
  else playVideo();
}
