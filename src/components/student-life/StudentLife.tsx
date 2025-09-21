import { useAnchorScroll } from "../../hooks/useAnchorScroll";
import { EventsAndCelebrationsSection } from "./events-and-celebrations/EventsAndCelebrationsSection";
import { ExtracurricularActivitiesSection } from "./extracurricular-activities/ExtracurricularActivitiesSection";
import { StudentSupportSection } from "./student-support/ExtracurricularActivitiesSection";
import { WelcomeStudentLifeSection } from "./WelcomeStudentLifeSection";

export const StudentLife = () => {
    useAnchorScroll();
    return (
        <>
            <WelcomeStudentLifeSection />
            <ExtracurricularActivitiesSection />
            <EventsAndCelebrationsSection />
            <StudentSupportSection />
        </>
    );
};
