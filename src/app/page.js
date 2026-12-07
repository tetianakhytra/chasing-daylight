

import Image from 'next/image';
import Button from '@/components/Button';
import styles from './page.module.css';
import CtaBanner from "@/components/CtaBanner";

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div>
          <h1 className="display">Make a break part of the workday.</h1>
          <p className="lead">
            A team campaign in the Easymove app where every minute outside lifts
            the whole team. Easy to start. Easy to run.
          </p>
          <Button href="/book-a-demo">Book a demo</Button>
        </div>
        <Image
          src="/images/hero-phone.png"
          alt="The Chasing Daylight home screen in the Easymove app"
          width={460}
          height={549}
          quality={100}
          priority
        />
      </section>

     <section className={styles.stats}>
  <h2>Small breaks. Simple reasons</h2>
  <div className={styles.statRow}>
    <div className={styles.stat}>
      <p className={styles.bigNumber}>5-10 min</p>
      <p className="bodyStrong">per micro-activity</p>
    </div>
          <div className={styles.stat}>
            <p className={styles.bigNumber}>1 hour</p>
            <p className="bodyStrong">of daylight is recommended in autumn and winter</p>
          </div>
          <div className={styles.stat}>
            <p className={styles.bigNumber}>+46 min</p>
            <p className="bodyStrong">more sleep at night for office workers with windows</p>
          </div>
        </div>
        <p>Sources: Sundhed.dk 2026, Northwestern Medicine research with 49 people</p>
      </section>

      <section id="how-it-works" className={styles.steps}>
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
            <p>Each 5-10 minutes in daylight.</p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNumber}>3</span>
            <h3>See team progress</h3>
            <p>Every minute lifts the team.</p>
          </div>
        </div>
      </section>

    {/* ===== App ===== */}
<section className={styles.app}>
  <div className={styles.appRow}>

    {/* left column: two callouts */}
    <div className={`${styles.appText} ${styles.left}`}>
      <div className={`${styles.callout} ${styles.toRight}`}>
        <h3>Follow the team bar</h3>
        <p className="bodyStrong">Every minute you log moves it from grey to golden</p>
      </div>
      <div className={`${styles.callout} ${styles.toRight}`}>
        <h3>Check the leaderboard</h3>
        <p className="bodyStrong">See how many minutes each team has collected</p>
      </div>
    </div>

    <Image src="/images/app-home-v2.png" alt="Easymove app: Home screen" width={360} height={750} quality={100} />

    {/* right column: one callout */}
    <div className={`${styles.appText} ${styles.right}`}>
      <div className={`${styles.callout} ${styles.toLeft}`}>
        <h3>Choose a micro-activity</h3>
        <p className="bodyStrong">Get your daylight in small breaks</p>
      </div>
    </div>

  </div>
</section>


     <CtaBanner
  title="Daylight is a simple reason to step outside, take a breath and return to your day."
  text="Ready to light up your team?"
  buttonLabel="Book a demo"
  buttonHref="/book-a-demo"
/>
    </>
  );
}