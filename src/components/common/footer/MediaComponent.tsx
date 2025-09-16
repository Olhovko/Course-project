import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

export const MediaComponent = () => {
    const date = new Date().getFullYear();

    return (
        <div className="row-start-2 col-start-1 col-end-3">
            <div className="flex justify-between items-center border-y-2 border-[#656567] py-[20px] mt-[40px]">
                <div className="flex justify-between items-center gap-2">
                    <span className="block border-r-2 pr-2">
                        Terms of Service
                    </span>
                    <span className="block border-r-2 pr-2">
                        Privacy Policy
                    </span>
                    <span className="block">Cookie Policy</span>
                </div>
                <div className="flex justify-between items-center gap-2">
                    <a
                        href="https://www.facebook.com"
                        className="border-2 p-[14px] rounded-md bg-[#FFDECC]"
                    >
                        <FaFacebook />
                    </a>
                    <a
                        href="https://x.com/"
                        className="border-2 p-[14px] rounded-md bg-[#FFDECC]"
                    >
                        <FaTwitter />
                    </a>
                    <a
                        href="https://ru.linkedin.com/"
                        className="border-2 p-[14px] rounded-md bg-[#FFDECC]"
                    >
                        <FaLinkedin />
                    </a>
                </div>
            </div>
            <p className="text-[#656567] text-center mt-[20px]">
                Copyright © {date} Little Learners Academy. All rights reserved.
            </p>
        </div>
    );
};
