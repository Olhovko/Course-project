import { TableDataComponent1 } from "./TableDataComponent";

export const FeeStructure = () => {
    return (
        <div className="flex flex-col justify-center items-center mb-[150px] w-full">
            <div className="flex flex-col justify-center items-center mb-[80px]">
                <p className="text-[16px] font-medium px-[14px] py-[8px] border-2 rounded-md mb-[14px] bg-white text-center">
                    Our Features
                </p>
                <h2 className="text-[48px] font-bold mb-[14px]">
                    Fee Structure
                </h2>
                <span className="block w-[880px] text-center text-[16px] font-medium">
                    Our fee structure is transparent, and we strive to keep our
                    fees competitive within the education sector. The fees vary
                    based on the program, age group, and any additional services
                    chosen.
                </span>
            </div>
            <div className="w-[92%] p-12 mb-12 bg-white border-2 rounded-md shadow-[4px_4px_1px_black]">
                <div className="overflow-hidden">
                    <div className="border-2 border-black rounded-lg">
                        <table className="w-full border-collapse">
                            <thead className="bg-[#FFEFE5]">
                                <tr>
                                    <th className="w-[20%] px-6 py-5 border-r-2 text-left text-[18px] font-medium rounded-tl-xl rounded-bl-xl">
                                        Program
                                    </th>
                                    <th className="w-[20%] px-6 py-5] border-r-2 text-left text-[18px] font-medium">
                                        Age Group
                                    </th>
                                    <th className="w-[20%] px-6 py-5 border-r-2 text-left text-[18px] font-medium">
                                        Annual Tuition
                                    </th>
                                    <th className="w-[20%] px-6 py-5 border-r-2 text-left text-[18px] font-medium">
                                        Registration Fee
                                    </th>
                                    <th className="w-[20%] px-6 py-5 text-left text-[18px] font-medium rounded-tr-xl rounded-br-xl">
                                        Activity Fee
                                    </th>
                                </tr>
                            </thead>
                        </table>
                    </div>

                    <div className="h-8 bg-white"></div>

                    <div className="border-2 border-black rounded-lg">
                        <table className="w-full border-collapse">
                            <tbody className="bg-white">
                                {TableDataComponent1.map((item) => (
                                    <tr
                                        key={item.prog}
                                        className="border-b-2 last:border-b-0"
                                    >
                                        <td className="w-[20%] px-6 py-5 border-r-2 whitespace-nowrap text-[18px] rounded-tl-xl rounded-bl-xl">
                                            {item.prog}
                                        </td>
                                        <td className="w-[20%] px-6 py-5 border-r-2 whitespace-nowrap text-[18px]">
                                            {item.age}
                                        </td>
                                        <td className="w-[20%] px-6 py-5 border-r-2 whitespace-nowrap text-[18px]">
                                            {item.tuition}
                                        </td>
                                        <td className="w-[20%] px-6 py-5 border-r-2 whitespace-nowrap text-[18px]">
                                            {item.registration}
                                        </td>
                                        <td className="w-[20%] px-6 py-5 whitespace-nowrap text-[18px] rounded-tr-xl rounded-br-xl">
                                            {item.activity}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="w-[92%] p-12 bg-white border-2 rounded-md shadow-[4px_4px_1px_black]">
                <div className="overflow-hidden">
                    <div className="border-2 border-black rounded-lg">
                        <table className="w-full border-collapse">
                            <thead className="bg-[#FFEFE5]">
                                <tr>
                                    <th className="px-6 py-5 text-left text-[24px] font-bold rounded-xl">
                                        Additional Services
                                    </th>
                                </tr>
                            </thead>
                        </table>
                    </div>

                    <div className="h-8 bg-white"></div>

                    <div className="border-2 border-black rounded-lg">
                        <table className="w-full border-collapse">
                            <tbody className="bg-white">
                                {TableDataComponent1.map((item) => (
                                    <tr
                                        key={item.prog}
                                        className="border-b-2 last:border-b-0"
                                    >
                                        <td className="w-1/2 px-6 py-5 border-r-2 whitespace-nowrap text-[18px] rounded-tl-xl rounded-bl-xl">
                                            {item.prog}
                                        </td>
                                        <td className="w-1/2 px-6 py-5 whitespace-nowrap text-[18px] rounded-tr-xl rounded-br-xl">
                                            {item.activity}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};
