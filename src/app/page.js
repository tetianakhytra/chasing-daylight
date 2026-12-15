

import Image from 'next/image';
import Button from '@/components/Button';
import styles from './page.module.css';
import CtaBanner from "@/components/CtaBanner";
import Benefit from "@/components/Benefit";
import EasymoveLink from "@/components/EasymoveLink";

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div>
          <h1 className="display">Turn outdoor breaks into a team habit.</h1>
          <p className="lead">
            A team campaign in the Easymove app where employees take short outdoor
  breaks and every minute outside contributes to one shared company goal.
          </p>
          <Button href="/book-a-demo">Book a demo</Button>
        </div>
        <Image
          src="/images/hero_image.png"
          alt="The Chasing Daylight home screen in the Easymove app"
          width={460}
          height={549}
          quality={100}
          priority
        />
      </section>

  <section className={styles.why}>
  <div>
   <h2 className="titleLine">Why short breaks?</h2>
    <p>
      Small pauses in the working day are easy to start, and research gives
      some good reasons to make them a habit.
    </p>
    <p className={styles.whyNote}>
      Chasing Daylight helps your team start, and keep going together.
    </p>
  </div>

  <div className={styles.whyList}>
   <Benefit
  title="A little more energy"
  text={
    <>
      A meta-analysis of short breaks found small gains in energy and less
      tiredness. It found no clear effect on performance. (
      <a
        href="https://pubmed.ncbi.nlm.nih.gov/36044424/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Albulescu et al., 2022
      </a>
      )
    </>
  }
/>

<Benefit
  title="Less sitting, more moving"
  text={
    <>
      WHO guidelines advise adults to limit the time they spend sitting and to
      replace it with physical activity of any intensity. (
      <a
        href="https://www.who.int/publications/i/item/9789240015128"
        target="_blank"
        rel="noopener noreferrer"
      >
        WHO, 2020
      </a>
      )
    </>
  }
/>

<Benefit
  title="Better together"
  text={
    <>
      In a review of eight studies, workplace programmes built around shared
      activities tended to report better employee well-being. The evidence is
      limited. (
      <a
        href="https://pubmed.ncbi.nlm.nih.gov/28813009/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Daniels et al., 2017
      </a>
      )
    </>
  }
/>
  </div>


</section>

      <section className={styles.steps}>
        <h2>Three steps to a lighter day</h2>
        <div className={styles.stepRow}>
          <div className={styles.step}>
            <span className={styles.stepNumber}>1</span>
            <h3>Invite your team</h3>
            <p>One link. Simple way to start.</p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNumber}>2</span>
            <h3>Take breaks outside</h3>
            <p>Complete short 5–10 minute outdoor challenges.</p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNumber}>3</span>
            <h3>See team progress</h3>
            <p>Watch the shared bar fill up.</p>
          </div>
        </div>
      </section>

    {/* ===== App ===== */}
<section className={styles.app}>
   <h2 className="titleLine">How it works</h2>
<p className={styles.appIntro}>
  This is what your employees see in the Easymove app: one team bar, a few
  small breaks and a leaderboard.
</p>
<p className={styles.appNote}>Simple to start, simple to follow.</p>
  <div className={styles.appRow}>

    {/* left column: two callouts */}
    <div className={`${styles.appText} ${styles.left}`}>
      <div className={`${styles.callout} ${styles.toRight}`}>
        <h3>Follow the team bar</h3>
        <p className="bodyStrong">Every minute you log moves it from grey to golden</p>
      </div>
      <div className={`${styles.callout} ${styles.toRight}`}>
        <h3>Check the leaderboard</h3>
        <p className="bodyStrong">See how many minutes each team has logged</p>
      </div>
    </div>

    <Image src="/images/app_home.png" alt="Easymove app: Home screen" width={360} height={750} quality={100} />

    {/* right column: one callout */}
    <div className={`${styles.appText} ${styles.right}`}>
      <div className={`${styles.callout} ${styles.toLeft}`}>
        <h3>Choose a micro-activity</h3>
        <p className="bodyStrong">Pick a short outdoor activity and earn minutes for your team</p>
      </div>
    </div>

  </div>
  
</section>

<section className={styles.gets}>
  <h2 className="titleLine">What your company gets</h2>
  <div className={`${styles.whyList} ${styles.getsGrid}`}>
    <Benefit
      title="An onboarding package"
      text="Information for both management and employees."
    />
    <Benefit
      title="One shared goal"
      text="All teams work towards the same number of minutes."
    />
    <Benefit
      title="Activities that fit"
      text="Adapted to the culture and needs of your company."
    />
    <Benefit
      title="Results you can follow"
      text="See the progress and how the teams are doing."
    />
  </div>
</section>

<EasymoveLink
  title="Meet Easymove"
  text="Want to see more of the app behind Chasing Daylight? Learn about Easymove on its own website."
  linkText="Visit the Easymove website"
  tone="white"
/>

     <CtaBanner
  title="Daylight is a simple reason to step outside, take a breath and return to your day"
  text="Ready to light up your team?"
  buttonLabel="Book a demo"
  buttonHref="/book-a-demo"
/>
    </>
  );
}