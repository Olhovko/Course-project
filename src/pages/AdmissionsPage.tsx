import { Admissions } from "../components/admissions/Admissions";
import { Footer } from "../components/common/footer/Footer";
import { Header } from "../components/common/header/Header";

export const AdmissionsPage = () => {
    return (
        <>
            <Header />
            <section className="pt-[16px]">
                <Admissions />
            </section>
            <Footer />
        </>
    );
};
