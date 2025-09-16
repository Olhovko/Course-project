import { TeamMemberItem } from "./TeamMemberItem";
import { TeamMembersData } from "./TeamMembersData";

export const TeamMembersSection = () => {
    return (
        <div
            id="team-members-section"
            className="flex flex-col justify-center items-center mb-[150px]"
        >
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white text-center">
                    Our Teachers With Experties
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Our Team Members
                </h2>
                <span className="block w-[880px] text-center text-[16px] font-medium">
                    At Little Learners Academy, our teaching team is the heart
                    of our educational journey. We take great pride in employing
                    highly qualified and passionate educators who possess a deep
                    understanding of early childhood development. Our teachers
                    create a warm and engaging atmosphere, encouraging
                    curiosity, instilling confidence, and fostering a love for
                    learning.
                </span>
            </div>
            <div className="grid grid-cols-2 gap-6">
                {TeamMembersData.map((member) => (
                    <div key={member.id}>
                        <TeamMemberItem
                            id={member.id}
                            image={member.image}
                            name={member.name}
                            title={member.title}
                            text={member.text}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
