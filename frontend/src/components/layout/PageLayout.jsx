import Navbar from "./Navbar";
import Footer from "./Footer";
import MeteorGrid from "../ui/MeteorGridBackground";

function PageLayout({ children }) {
  return (
    <div className="page-layout">
      <MeteorGrid
        className="site-meteor-grid"
        backgroundColor="#F7F5F0"
        blockColor="#E8D9B0"
        glowColor="#D9BC72"
        scanColor="#F2DC96"
        meteorColor="#B8955A"
        shardColor="#D4B87A"
        fieldHeight={0.75}
        waves={2}
        waveDuration={7}
        waveWidth={12}
        waveLift={0.22}
        wallGlow={0.3}
        meteors={true}
        meteorInterval={3}
        meteorFlight={1.8}
        clickPulse={false}
        parallax={0.2}
        bloom={typeof window !== "undefined" && window.innerWidth < 768 ? 0 : 0.25}
        vignette={0.12}
        riseIn={true}
      />

      <Navbar />

      <main className="page-content">
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default PageLayout;