import { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { NavBar } from './components/NavBar';
import { HeroCanvas } from './components/HeroCanvas';
import { PostHeroSections } from './components/PostHeroSections';
import { BackToTop } from './components/BackToTop';

function App() {
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Disable scroll while loading
  useEffect(() => {
    if (loadingProgress < 100) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [loadingProgress]);

  return (
    <div className="relative bg-[#0a0a0a] min-h-screen">
      <LoadingScreen progress={loadingProgress} />
      
      <NavBar />
      
      {/* 
        HeroCanvas sets up the 600vh scroll container internally 
        and pins the canvas element while scrolling.
      */}
      <HeroCanvas onProgress={setLoadingProgress} />
      
      {/* 
        These sections render after the 600vh scroll container.
        Since HeroCanvas is 600vh tall, the user will scroll through the cinematic 
        experience first, and then naturally land on these sections.
      */}
      <PostHeroSections />
      
      <BackToTop />
    </div>
  );
}

export default App;
