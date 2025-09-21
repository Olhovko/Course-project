import { useAnchorScroll } from "../../hooks/useAnchorScroll";
import { AdmissionProcessSection } from "./admission-process/AdmissionProcessSection";
import { FeeStructure } from "./feeStructure/FeeStructure";
import { WelcomeAdmissionsSection } from "./WelcomeAdmissionsSection";

export const Admissions = () => {
    useAnchorScroll();
    return (
        <>
            <WelcomeAdmissionsSection />
            <AdmissionProcessSection />
            <FeeStructure />
        </>
    );
};
