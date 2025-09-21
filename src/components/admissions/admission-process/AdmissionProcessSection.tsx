import { AdmissionProcessData } from "./AdmissionProcessData";
import { AdmissionProcessItem } from "./AdmissionProcessItem";

export const AdmissionProcessSection = () => {
    return (
        <div className="flex flex-col justify-center items-center mb-[150px]">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white text-center">
                    Process
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Admission Process
                </h2>
                <span className="block w-[880px] text-center text-[16px] font-medium">
                    Embark on a remarkable educational journey with us! Our
                    Admission and Enrollment process is the gateway to providing
                    your child with an exceptional learning experience at our
                    kindergarten school
                </span>
            </div>
            <div className="grid grid-cols-3 gap-8">
                {AdmissionProcessData.map((data) => (
                    <div
                        key={data.id}
                        className="hover:scale-105 transition-transform"
                    >
                        <AdmissionProcessItem
                            id={data.id}
                            image={data.image}
                            title={data.title}
                            text={data.text}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
