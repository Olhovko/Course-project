import { BsFillTelephoneFill } from "react-icons/bs";
import { FaEnvelope } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MapLink } from "./MapLink";

export const ContactsInformation = () => {
    return (
        <div className="flex flex-col justify-between">
            <div className="mb-[40px]">
                <img
                    src="./src/assets/image/icons/logo.png"
                    alt="Logo"
                    className="w-[182px] h-[40px] mb-[16px]"
                />
                <span className="block w-[393px] text-[16px] font-medium text-[#4C4C4D]">
                    We believe in the power of play to foster creativity,
                    problem-solving skills, and imagination.
                </span>
            </div>
            <div className="flex flex-col gap-[20px] text-[#262626]">
                <div className="flex items-center">
                    <div className="border bg-[#FFF5F0] p-[6px] rounded-md mr-[4px]">
                        <FaEnvelope className="w-[20px] h-[20px] " />
                    </div>
                    <span>hello@littlelearners.com</span>
                </div>
                <div className="flex items-center">
                    <div className="border bg-[#FFF5F0] p-[6px] rounded-md mr-[4px]">
                        <BsFillTelephoneFill className="w-[20px] h-[20px] " />
                    </div>
                    <span>+91 91813 23 2309</span>
                </div>
                <div className="flex items-center">
                    <div className="border bg-[#FFF5F0] p-[6px] rounded-md mr-[4px]">
                        <FaLocationDot className="w-[20px] h-[20px]" />
                    </div>
                    <MapLink 
                        lat={53.903004}
                        lon={27.560643}
                        address="Somewhere in the World"
                        zoom={15}
                    />
                </div>
            </div>
        </div>
    );
};
