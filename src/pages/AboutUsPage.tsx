import { AboutUs } from "../components/about_us/AboutUs";
import { Footer } from "../components/common/footer/Footer";
import { Header } from "../components/common/header/Header";

export const AboutUsPage = () => {
    return (
        <>
            <Header />
            <section className="pt-[16px]">
                <AboutUs />
            </section>
            <Footer />
        </>
    );
};
