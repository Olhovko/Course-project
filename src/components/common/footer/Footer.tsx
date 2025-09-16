import { ContactsInformation } from "./ContactsInformation";
import { FooterNavigation } from "./FooterNavigation";
import { MediaComponent } from "./MediaComponent";

export const Footer = () => {
    return (
        <div className="flex justify-center items-center">
            <div className="grid grid-cols-2 border-2 rounded-md bg-white px-[80px] pt-[80px] pb-[40px] mb-[40px] shadow-[5px_5px_1px_black]">
                <ContactsInformation />
                <FooterNavigation />
                <MediaComponent />
            </div>
        </div>
    );
};
