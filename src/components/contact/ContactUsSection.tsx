import { FaEnvelope, FaLocationDot } from "react-icons/fa6";
import { MapLink } from "../common/footer/MapLink";
import { BsFillTelephoneFill } from "react-icons/bs";
import { IoTime } from "react-icons/io5";

export const ContactUsSection = () => {
    return (
        <div
            id="contact-us-section"
            className="flex justify-center items-center mt-[40px]"
        >
            <div className="flex justify-between items-center relative w-[1280px] bg-white border-2 rounded-md shadow-[4px_4px_1px_black] px-[80px] py-[100px] mb-[80px]">
                <div>
                    <img
                        src="/image/icons/icon13.png"
                        alt="small squares icon"
                        className="absolute top-0 left-0"
                    />
                    <span className="border-2 rounded-md px-[16px] py-[8px] ">
                        Contact Us
                    </span>
                    <h2 className="mt-[10px] text-[38px] font-bold leading-[130%]">
                        Feel Free To Connect With Us
                    </h2>
                </div>
                <div className="w-[535px] text-[16px] font-medium">
                    <p className="mb-[30px]">
                        We value open communication and are eager to assist you
                        with any inquiries. Feel free to reach out to us through
                        any of the following contact methods
                    </p>
                    <div className="grid grid-cols-2 gap-[20px]">
                        <div className="flex items-center border-2 bg-[#FFFCFA] rounded-md p-[16px]">
                            <div className="border bg-[#FFF5F0] p-[6px] rounded-md mr-[4px]">
                                <FaEnvelope className="w-[20px] h-[20px] " />
                            </div>
                            <span className="text-[16px]">
                                hello@littlelearners.com
                            </span>
                        </div>
                        <div className="flex items-center border-2 bg-[#FFFCFA] rounded-md p-[16px]">
                            <div className="border bg-[#FFF5F0] p-[6px] rounded-md mr-[4px] ">
                                <BsFillTelephoneFill className="w-[20px] h-[20px] " />
                            </div>
                            <span className="text-[16px]">
                                +91 91813 23 2309
                            </span>
                        </div>
                        <div className="flex items-center border-2 bg-[#FFFCFA] rounded-md p-[16px]">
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
                        <div className="flex items-center border-2 bg-[#FFFCFA] rounded-md p-[16px]">
                            <div className="border bg-[#FFF5F0] p-[6px] rounded-md mr-[4px] ">
                                <IoTime className="w-[20px] h-[20px] " />
                            </div>
                            <span className="text-[16px]">
                                Office Hours-9am-6pm
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
