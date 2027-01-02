import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { viewerProfiles, type ProfileId, type Project } from './data/portfolio';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import CustomCursor from './components/CustomCursor';
import OpeningSequence from './components/OpeningSequence';
import ProfileSelector from './components/ProfileSelector';

// Defer the portfolio and overlays until the visitor needs them.
const loadHome = () => import('./components/PortfolioHome');
const PortfolioHome = lazy(loadHome);
const PlayIntro = lazy(() => import('./components/PlayIntro'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

type Stage = 'opening' | 'profiles' | 'home';

export default function App() {
  return (
    <SmoothScrollProvider>
      <Series />
    </SmoothScrollProvider>
  );
}

function Series() {
  const [stage, setStage] = useState<Stage>('opening');
  const [profileId, setProfileId] = useState<ProfileId>('main');
  const [playing, setPlaying] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const soundtrackRef = useRef<HTMLAudioElement>(null);
  const soundAllowed = useRef(true);
  const { scrollTo, lock, unlock } = useSmoothScroll();

  useEffect(() => {
    if (stage === 'home') return;
    lock();
    return unlock;
  }, [stage, lock, unlock]);

  const playSoundtrack = useCallback(() => {
    const soundtrack = soundtrackRef.current;
    if (!soundtrack) return;
    soundtrack.volume = 0.25;
    void soundtrack.play().catch(() => setSoundOn(!soundtrack.paused && !soundtrack.error));
  }, []);

  const toggleSoundtrack = () => {
    const soundtrack = soundtrackRef.current;
    if (!soundtrack) return;
    soundAllowed.current = soundtrack.paused;
    if (soundAllowed.current) playSoundtrack();
    else soundtrack.pause();
  };

  const replayOpening = () => {
    soundtrackRef.current?.pause();
    setStage('opening');
  };

  const pickProfile = useCallback(
    (id: ProfileId) => {
      setProfileId(id);
      if (stage !== 'home') {
        // Start playback in the profile selection gesture so browsers can allow audio.
        if (soundAllowed.current) playSoundtrack();
        window.scrollTo(0, 0);
        setStage('home');
      } else {
        const p = viewerProfiles.find((v) => v.id === id)!;
        setToast(`Now watching as ${p.name} — ${p.blurb.toLowerCase()}`);
        scrollTo(0, { offset: 0 });
      }
    },
    [stage, scrollTo, playSoundtrack],
  );

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const closeIntro = useCallback(() => setPlaying(false), []);
  const closeProject = useCallback(() => setProject(null), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const showProfiles = () => {
    // Start fetching while the visitor chooses a profile.
    void loadHome().catch(() => {});
    setStage('profiles');
  };

  return (
    <LayoutGroup>
      <div className="grain" aria-hidden />
      <CustomCursor />
      <audio
        ref={soundtrackRef}
        src="/assets/Documentary_audio.mp3"
        preload="auto"
        loop
        onPlay={() => setSoundOn(true)}
        onPause={() => setSoundOn(false)}
        onError={() => setSoundOn(false)}
      />

      <AnimatePresence mode="wait">
        {stage === 'opening' && <OpeningSequence key="opening" onDone={showProfiles} />}
        {stage === 'profiles' && <ProfileSelector key="profiles" onPick={pickProfile} />}
      </AnimatePresence>

      {stage === 'home' && (
        <Suspense fallback={<p role="status" className="gutter pt-24 text-sm text-mist">Loading portfolio…</p>}>
          <PortfolioHome
            profileId={profileId}
            onSwitch={pickProfile}
            soundOn={soundOn}
            onToggleSound={toggleSoundtrack}
            onPlay={() => setPlaying(true)}
            onResume={() => setResumeOpen(true)}
            onProject={setProject}
            onReplay={replayOpening}
          />
        </Suspense>
      )}

      <Suspense fallback={null}>
        <AnimatePresence>{playing && <PlayIntro key="intro" onClose={closeIntro} />}</AnimatePresence>
        <AnimatePresence>{project && <ProjectModal key="project" project={project} onClose={closeProject} onSwitch={setProject} />}</AnimatePresence>
        <AnimatePresence>{resumeOpen && <ResumeModal key="resume" onClose={closeResume} />}</AnimatePresence>
      </Suspense>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="glass fixed bottom-6 left-1/2 z-[150] w-[min(92vw,420px)] -translate-x-1/2 rounded-xl px-5 py-3 text-center text-sm text-bone"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
