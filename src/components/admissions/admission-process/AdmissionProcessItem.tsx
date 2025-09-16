import type { AdmissionProcessType } from "../../../types/admissionProcess";

export const AdmissionProcessItem = ({
    id,
    image,
    title,
    text,
}: AdmissionProcessType) => {
    return (
        <>
            <div>
                <span className="text-[44px] font-extrabold border-2 py-[10px] px-[24px] bg-white rounded-md shadow-[4px_4px_1px_black]">
                    {id < 10 ? "0" + id : id}
                </span>
                <img src={image} alt={title} className="w-[101px] h-[63px]" />
            </div>
            <div className="border-2 p-[40px] bg-white rounded-md shadow-[4px_4px_1px_black] w-[400px] h-[255px]">
                <p className="text-[30px] font-bold mb-[16px]">{title}</p>
                <span className="text-[16px] font-medium">{text}</span>
            </div>
        </>
    );
};
