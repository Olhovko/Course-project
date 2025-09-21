export const FooterNavigation = () => {
    return (
        <ul className="flex justify-between gap-10">
            <li className="flex flex-col gap-[14px]">
                <h6 className="mb-[20px] text-[16px] font-semibold">Home</h6>
                <a href="#welcome-section">Features</a>
                <a href="#testimonials-section">Our Testimonials</a>
                <a href="#questions-section">FAQ</a>
            </li>
            <li className="flex flex-col gap-[14px]">
                <h6 className="mb-[20px] text-[16px] font-semibold">
                    About Us
                </h6>
                <a href="/aboutUs#mission-visions-section">Our Mission</a>
                <a href="/aboutUs#mission-visions-section">Our Vission</a>
                <a href="/aboutUs#awards-section">Awards and Recognitions</a>
                <a href="/aboutUs#history-section">History</a>
                <a href="/aboutUs#team-members-section">Teachers</a>
            </li>
            <li className="flex flex-col gap-[14px]">
                <h6 className="mb-[20px] text-[16px] font-semibold">
                    Academics
                </h6>
                <a href="/academics#special-features">Special Features</a>
                <a href="/academics#galery-section">Gallery</a>
            </li>
            <li className="flex flex-col gap-[14px]">
                <h6 className="mb-[20px] text-[16px] font-semibold">
                    Contact Us
                </h6>
                <a href="/contact#student-information-section">Information</a>
                <a href="/contact#contact-us-section">Map & Direction</a>
            </li>
        </ul>
    );
};
