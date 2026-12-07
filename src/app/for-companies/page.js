import CtaBanner from "@/components/CtaBanner";
import styles from "./page.module.css"
import Button from '@/components/Button';
import Stat from "@/components/Stat";
import Benefit from "@/components/Benefit";
import Image from "next/image";

export default function ForCompanies() {
 return (
  <>
<section className={styles.hero}>
  <h1 className={styles.title}>Give your team a reason to step outside</h1>
  <p className={styles.subtitle}>
    Chasing Daylight is a simple team campaign that doesn't take much work from you.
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
<section className={styles.why}>
  <h2>Why it is worth it</h2>

  <div className={styles.columns}>
    <div>
      <h3 className={styles.columnTitle}>For your company</h3>
      <Benefit title="One shared goal" text="Bring teams and locations together around a common goal." />
      <Benefit title="Ready to use" text="Campaign materials and activities are prepared for you." />
      <Benefit title="Your brand, your campaign" text="Add your company logo and choose activities that fit your workplace." />
    </div>

    <div>
      <h3 className={styles.columnTitle}>For your employees</h3>
      <Benefit title="Short outdoor breaks" text="Take 5–10 minutes outside during the workday." />
      <Benefit title="Easy to start" text="Simple activities with no complicated setup." />
      <Benefit title="A shared achievement" text="Everyone can contribute and follow the team's progress." />
    </div>
  </div>
</section>

<section className={styles.end}>
  <div>
    <h2>What you see at the end</h2>
    <p className={styles.intro}>
      When the campaign is over, everyone sees the same result: the total minutes outside and whether the company goal was reached.
    </p>

    <Benefit title="One number for the company" text="All minutes from all teams, added together" />
    <Benefit title="The goal, reached or not" text="A clear answer you can share with your employees" />
    <Benefit title="A ranking of the teams" text="Everyone can see how their team did" />
  </div>

  <div className={styles.phone}>
    <Image
      src="/images/companies-result.png"
      alt="Example result screen of the app: Campaign complete, 605 minutes outside together, and a list of three teams with their minutes."
      width={342}
      height={741}
      className={styles.phoneImg}
    />
    <p className={styles.caption}>Example screen with made-up numbers.</p>
  </div>
</section>

    <CtaBanner
      title="Ready to light up your team?"
      buttonLabel="Book a demo"
      buttonHref="/book-a-demo"
    />
  </>
);
}