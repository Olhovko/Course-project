import { useAnchorScroll } from "../../hooks/useAnchorScroll";
import { RoomGallery } from "./room-gallery/RoomGallery";
import { SpecialFeatures } from "./SpecialFeatures";
import { StudentsLearnSection } from "./students-learn/StudentsLearnSection";
import { WelcomeAcademicsSection } from "./WelcomeAcademicsSection";

export const Academics = () => {
    useAnchorScroll();
    return (
        <>
            <WelcomeAcademicsSection />
            <SpecialFeatures />
            <StudentsLearnSection />
            <RoomGallery />
        </>
    );
};
