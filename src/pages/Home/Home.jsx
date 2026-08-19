import Navbar from "../../components/Navbar/Navbar";
import Hero from "./secoes/Hero/Hero";
import Diferenciais from "./secoes/Diferenciais/Diferenciais";
import Sobre from "./secoes/Sobre/Sobre";
import BarraInstitucional from "./secoes/BarraInstitucional/BarraInstitucional";
import Servicos from "./secoes/Servicos/Servicos";
import ObrasDestaque from "./secoes/ObrasDestaque/ObrasDestaque";

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <BarraInstitucional />
            <Diferenciais />
            <Servicos />
            <ObrasDestaque />
            <Sobre />
        </>
    );
}

export default Home;