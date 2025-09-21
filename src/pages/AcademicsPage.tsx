import { Academics } from "../components/academics/Academics";
import { Footer } from "../components/common/footer/Footer";
import { Header } from "../components/common/header/Header";

export const AcademicsPage = () => {
    return (
        <>
            <Header />
            <section className="pt-[16px]">
                <Academics />
            </section>
            <Footer />
        </>
    );
};
