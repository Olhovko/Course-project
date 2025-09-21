import { useAnchorScroll } from "../../hooks/useAnchorScroll";
import { ContactUsSection } from "./ContactUsSection";
import { StudentInformationSection } from "./student-information/StudentInformationSection";

export const Contact = () => {
    useAnchorScroll();
    return (
        <>
            <ContactUsSection />
            <StudentInformationSection />
        </>
    );
};
