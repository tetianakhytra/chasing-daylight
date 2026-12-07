import CtaBanner from "@/components/CtaBanner";
import styles from "./page.module.css"
import Button from '@/components/Button';
import Stat from "@/components/Stat";

export default function ForCompanies() {
 return (
  <>
<section className={styles.hero}>
  <h1 className={styles.title}>Give your team a reason to step outside</h1>
  <p className={styles.subtitle}>
    Chasing Daylight is a simple team campaign that doesn&apos;t take much work from you.
  </p>

  <div className={styles.bar} aria-hidden="true">
    <div className={styles.fill}></div>
  </div>

  <div className={styles.steps}>
    <div>
      <h2 className={styles.stepTitle}>Launch</h2>
      <p>Share your employees&apos; work emails. They get a link that opens the app.</p>
    </div>
    <div>
      <h2 className={styles.stepTitle}>During</h2>
      <p>Teams collect minutes. You do not need to do anything.</p>
    </div>
    <div>
      <h2 className={styles.stepTitle}>Finish</h2>
      <p>See the total minutes of your company and share the result.</p>
    </div>
  </div>

  <Button href="/book-a-demo">Book a demo</Button>
</section>
<section className={styles.results}>
  <h2>Results from earlier campaigns</h2>

  <div className={styles.row}>
    <Stat number="2,260" text="participants in around 300 teams at VELUX in 2025" />
    <Stat number="80%" text="felt a stronger bond with VELUX" />
    <Stat number="98%" text="at Nykredit felt a positive effect on their working day (a different campaign)" />
  </div>

  <p>Source: Running26.</p>
</section>
    <CtaBanner
      title="Ready to light up your team?"
      buttonLabel="Book a demo"
      buttonHref="/book-a-demo"
    />
  </>
);
}