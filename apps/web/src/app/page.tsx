import { HomeCallToAction } from '@/components/home/home-call-to-action';
import { HomeFeatures } from '@/components/home/home-features';
import { HomeFooter } from '@/components/home/home-footer';
import { HomeHeader } from '@/components/home/home-header';
import { HomeHero } from '@/components/home/home-hero';
import { HomeHowItWorks } from '@/components/home/home-how-it-works';
import { HomeStories } from '@/components/home/home-stories';

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <HomeHeader />
      <main>
        <HomeHero />
        <HomeFeatures />
        <HomeHowItWorks />
        <HomeStories />
        <HomeCallToAction />
      </main>
      <HomeFooter />
    </div>
  );
}
