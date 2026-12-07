import CtaBanner from "@/components/CtaBanner";

export default function ForCompanies() {
 return (
  <>
    <section style={{ padding: "96px" }}>
      <h1>For companies</h1>
    </section>

    <CtaBanner
      title="Ready to light up your team?"
      buttonLabel="Book a demo"
      buttonHref="/book-a-demo"
    />
  </>
);
}