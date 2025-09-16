import { Footer } from "../components/common/footer/Footer";
import { Header } from "../components/common/header/Header";
import { Contact } from "../components/contact/Contact";

export const ContactPage = () => {
    return (
        <>
            <Header />
            <section className="pt-[16px]">
                <Contact />
            </section>
            <Footer />
        </>
    );
};
