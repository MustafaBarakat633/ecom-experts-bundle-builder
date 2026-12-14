import Accordion from "./components/Accordion";

export default function App() {
  return (
    <div className="container mx-auto mt-7.75 sm:my-12.5 sm:px-5">
      <p className="font-extrabold text-center sm:hidden mb-5 text-3xl">
        Let&rsquo;s get started!
      </p>
      <main className="grid grid-cols-1 lg:gap-7.25 desktop:grid-cols-[4fr_1.15fr]">
        <Accordion />
        <section className="bg-surface-accent p-4">
          <h2 className="text-xl font-bold mb-2">
            Note to the Ecom Experts Technical Team
          </h2>
          Thank you for giving me the opportunity to work on this task.
          <br />
          <br />I would like to be transparent that I haven't been able to
          complete the entire assignment within the given timeframe due to my
          current work responsibilities as a Frontend Developer at Meta
          Software.
          <br />
          <br /> However, I've invested significant effort in this stage and am
          confident in the work I've completed so far. I would sincerely
          appreciate the opportunity for your technical team to review my
          current implementation and evaluate my approach, code quality, and
          technical decisions.
          <br />
          <br /> <strong>Regarding the typography:</strong> I have respected the
          font's licensing terms and used only the font weights made available
          by the font owner. I believe respecting font licenses and intellectual
          property rights is an important part of professional development.
          <br />
          <br />
          I'm also willing to discuss any part of the implementation, explain my
          decisions, and answer any technical questions about the task.
          <br />
          <br />
          I'm genuinely interested in this opportunity and would be grateful for
          a chance to continue working on the assignment and demonstrate my full
          capabilities.
          <br />
          <br />
          Thank you for your time and consideration.
        </section>
      </main>
    </div>
  );
}
