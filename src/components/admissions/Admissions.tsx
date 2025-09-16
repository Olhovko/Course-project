import { AdmissionProcessSection } from "./admission-process/AdmissionProcessSection";
import { FeeStructure } from "./feeStructure/FeeStructure";
import { WelcomeAdmissionsSection } from "./WelcomeAdmissionsSection";

export const Admissions = () => {
    return (
        <>
            <WelcomeAdmissionsSection />
            <AdmissionProcessSection />
            <FeeStructure />
        </>
    );
};
