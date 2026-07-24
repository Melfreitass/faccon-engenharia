import Navbar from "../../components/Navbar/Navbar";
import Hero from "./secoes/Hero/Hero";
import Diferenciais from "./secoes/Diferenciais/Diferenciais";
import Sobre from "./secoes/Sobre/Sobre";

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <Diferenciais />
            <Sobre />
        </>
    );
}

export default Home;