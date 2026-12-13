import Accordion from "./components/Accordion";

export default function App() {
  return (
    <div className="container mx-auto mt-7.75 sm:my-12.5">
      <p className="font-extrabold text-center sm:hidden mb-5 text-3xl">
        Let&rsquo;s get started!
      </p>
      <main className="grid grid-cols-1 lg:gap-7.25 lg:grid-cols-[minmax(0,768fr)_minmax(0,399fr)]">
        <Accordion />
        <section className="bg-gray-400">review column</section>
      </main>
    </div>
  );
}
