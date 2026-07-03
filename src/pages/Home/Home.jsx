import Navbar from "../../components/Navbar/Navbar";
import Hero from "./secoes/Hero/Hero";
import Diferenciais from "./secoes/Diferenciais/Diferenciais";

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <Diferenciais />
        </>
    );
}

export default Home;