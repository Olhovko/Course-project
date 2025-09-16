import { BenefitsSectiont } from "./BenefitsSection";
import { NavigateSection } from "./NavigateSection";
import { QuestionsSection } from "./questions-component/QuestionsSection";
import { TestimonialsSection } from "./testimonials-component/TestimonialsSection";
import { WelcomeSection } from "./WelcomeSection";

export const Home = () => {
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
