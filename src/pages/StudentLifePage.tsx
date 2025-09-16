import { Footer } from "../components/common/footer/Footer";
import { Header } from "../components/common/header/Header";
import { StudentLife } from "../components/student-life/StudentLife";

export const StudentLifePage = () => {
    return (
        <>
            <Header />
            <section className="pt-[16px]">
                <StudentLife />
            </section>
            <Footer />
        </>
    );
};