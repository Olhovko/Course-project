import { useState } from "react";
import { ButtonSelected } from "./ButtonSelected";
import { ClassroomsSection } from "./gallery-part/classrooms/ClassroomsSection";
import { ComputerSection } from "./gallery-part/computer/ComputerSection";
import { GardenSection } from "./gallery-part/garden/GardenSection";
import { LibrarySection } from "./gallery-part/library/LibrarySection";
import { ScienceSection } from "./gallery-part/science/ScienceSection";

export const RoomGallery = () => {
    const [activeCategory, setActiveCategory] = useState("all");

    const handleCategoryClick = (categoryId: string) => {
        setActiveCategory(categoryId);

        if (categoryId !== "all") {
            const element = document.getElementById(
                categoryId.replace("#", "")
            );
            if (element) {
                element.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                    inline: "center",
                });
            }
        }
    };

    const shouldShowSection = (sectionId: string) => {
        return activeCategory === "all" || activeCategory === sectionId;
    };

    return (
        <div id="galery-section" className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white">
                    Our Gallery
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Our Rooms Gallery
                </h2>
                <span className="block text-[16px] font-medium w-[880px] text-center">
                    Step into our Gallery and immerse yourself in a visual
                    journey of cherished moments and unforgettable experiences
                    at our kindergarten school.
                </span>
            </div>
            <div className="flex items-center justify-center gap-2 mb-[120px]">
                <ButtonSelected
                    name="All"
                    isActive={activeCategory === "all"}
                    onClick={() => handleCategoryClick("all")}
                />
                <ButtonSelected
                    name="Classrooms"
                    isActive={activeCategory === "#classroom-section"}
                    onClick={() => handleCategoryClick("#classroom-section")}
                />
                <ButtonSelected
                    name="Library"
                    isActive={activeCategory === "#library-section"}
                    onClick={() => handleCategoryClick("#library-section")}
                />
                <ButtonSelected
                    name="Science Lab"
                    isActive={activeCategory === "#science-section"}
                    onClick={() => handleCategoryClick("#science-section")}
                />
                <ButtonSelected
                    name="Computer Lab"
                    isActive={activeCategory === "#computer-section"}
                    onClick={() => handleCategoryClick("#computer-section")}
                />
                <ButtonSelected
                    name="Garden and Nature Area"
                    isActive={activeCategory === "#garden-section"}
                    onClick={() => handleCategoryClick("#garden-section")}
                />
            </div>
            <div className="flex flex-col gap-50">
                {shouldShowSection("#classroom-section") && (
                    <ClassroomsSection />
                )}
                {shouldShowSection("#library-section") && <LibrarySection />}
                {shouldShowSection("#science-section") && <ScienceSection />}
                {shouldShowSection("#computer-section") && <ComputerSection />}
                {shouldShowSection("#garden-section") && <GardenSection />}
            </div>
        </div>
    );
};
