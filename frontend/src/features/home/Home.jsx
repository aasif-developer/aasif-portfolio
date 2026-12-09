
import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import QuickHighlights from "./components/QuickHighlights";

function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <QuickHighlights />

      <section className="home-cta">
        <a href="/about" className="button button-primary">
          Discover My Story <span>→</span>
        </a>
      </section>
    </>
  );
}

export default Home;
