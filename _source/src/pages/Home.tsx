import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '@/i18n';
import { HeroScene } from '@/sections/HeroScene';
import { SignalScene } from '@/sections/SignalScene';
import { SignatureScene } from '@/sections/SignatureScene';
import { UniverseScene } from '@/sections/UniverseScene';
import { ExperienceScene } from '@/sections/ExperienceScene';
import { MissionsScene } from '@/sections/MissionsScene';
import { FinalCallScene } from '@/sections/FinalCallScene';
import { SceneRail } from '@/sections/SceneRail';

/** The landing experience: eight scenes, intro first (mounted at app level). */
export function Home() {
  const { lang } = useLang();

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const t1 = window.setTimeout(refresh, 300);
    const t2 = window.setTimeout(refresh, 1400);
    window.addEventListener('load', refresh);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('load', refresh);
    };
  }, [lang]);

  return (
    <>
      <HeroScene />
      <SignalScene />
      <SignatureScene />
      <UniverseScene />
      <ExperienceScene />
      <MissionsScene />
      <FinalCallScene />
      <SceneRail />
    </>
  );
}
