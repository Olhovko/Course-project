import { Footer } from "../components/common/footer/Footer";
import { Header } from "../components/common/header/Header";
import { Home } from "../components/home/Home";

export const HomePage = () => {
    return (
        <>
            <Header />
            <section className="pt-[16px]">
                <Home />
            </section>
            <Footer />
        </>
    );
};
