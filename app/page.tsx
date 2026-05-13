import Header from "./components/Header";
import Hero from "./components/Hero";
import Context from "./components/Context";
import Insight from "./components/Insight";
import Curriculum from "./components/Curriculum";
import SceneStrip from "./components/SceneStrip";
import Works from "./components/Works";
import Voices from "./components/Voices";
import Guides from "./components/Guides";
import Media from "./components/Media";
import Entry from "./components/Entry";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div style={{ position: "relative", zIndex: 1, paddingTop: 61 }}>
      <Header />
      <Hero />
      <Context />
      <Insight />
      <Curriculum />
      <SceneStrip />
      <Works />
      <Voices />
      <Guides />
      <Media />
      <Entry />
      <Footer />
    </div>
  );
}
