import { useAnchorScroll } from "../../hooks/useAnchorScroll";
import { AwardsSection } from "./awards/AwardsSection";
import { HistorySection } from "./hystory/HistorySection";
import { MissionAndVisionsSection } from "./MissionAndVisionsSection";
import { TeamMembersSection } from "./team-members/TeamMembersSection";
import { WelcomeSectionAboutUs } from "./WelcomeSectionAboutUs";

export const AboutUs = () => {
    useAnchorScroll();
    return (
        <>
            <WelcomeSectionAboutUs />
            <MissionAndVisionsSection />
            <AwardsSection />
            <HistorySection />
            <TeamMembersSection />
        </>
    );
};
