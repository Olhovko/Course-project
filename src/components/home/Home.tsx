import { useAnchorScroll } from "../../hooks/useAnchorScroll";
import { BenefitsSectiont } from "./BenefitsSection";
import { NavigateSection } from "./NavigateSection";
import { QuestionsSection } from "./questions-component/QuestionsSection";
import { TestimonialsSection } from "./testimonials-component/TestimonialsSection";
import { WelcomeSection } from "./WelcomeSection";

export const Home = () => {
    useAnchorScroll();
    return (
        <>
            <WelcomeSection />
            <BenefitsSectiont />
            <TestimonialsSection />
            <QuestionsSection />
            <NavigateSection />
        </>
    );
};
