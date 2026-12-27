import { motion } from 'framer-motion';
import { viewerProfiles, type ProfileId, type Project } from '../data/portfolio';
import About from './About';
import Achievements from './Achievements';
import ContinueWatching from './ContinueWatching';
import FinalCTA from './FinalCTA';
import Hero from './Hero';
import Navbar from './Navbar';
import Originals from './Originals';
import ResumeSection from './ResumeViewer';
import Scene from './Scene';
import Seasons from './Seasons';
import Skills from './Skills';
import TopPicks from './TopPicks';
import { EASE } from './fx';

type PortfolioHomeProps = {
  profileId: ProfileId;
  onSwitch: (id: ProfileId) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onPlay: () => void;
  onResume: () => void;
  onProject: (project: Project) => void;
  onReplay: () => void;
};

export default function PortfolioHome({
  profileId, onSwitch, soundOn, onToggleSound, onPlay, onResume, onProject, onReplay,
}: PortfolioHomeProps) {
  const order = viewerProfiles.find((profile) => profile.id === profileId)!.order;
  const sections = {
    about: <About />,
    journey: <Seasons />,
    originals: <Originals onOpen={onProject} />,
    picks: <TopPicks />,
    skills: <Skills />,
    moments: <Achievements />,
    story: <ResumeSection onView={onResume} />,
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1, ease: EASE }}>
      <Navbar order={order} profileId={profileId} onSwitch={onSwitch} soundOn={soundOn} onToggleSound={onToggleSound} />
      <main>
        <Hero key={profileId} onPlay={onPlay} onResume={onResume} profileId={profileId} />
        <ContinueWatching order={order} />
        {order.map((id) => (
          <Scene key={id} id={id} className={id === 'originals' ? '!py-0 sm:!py-0' : ''}>
            {sections[id]}
          </Scene>
        ))}
        <FinalCTA onReplay={onReplay} />
      </main>
    </motion.div>
  );
}
