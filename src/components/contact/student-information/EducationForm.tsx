import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { sendMail } from "../../../api/email";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

interface FormData {
    name: string;
    email: string;
    phone: string;
    studentName: string;
    studentAge: string;
    program: string;
    message: string;
}

export const EducationForm = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            studentName: "",
            studentAge: "",
            program: "",
            message: "",
        },
    });

    const [submitError, setSubmitError] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const programs = ["Nursery", "Pre - Kindergartens", "Kindergarten"];

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        try {
            await sendMail(
                data.name,
                data.email,
                data.program,
                data.studentName,
                data.studentAge,
                data.message,
                data.phone
            );
            setIsSubmitted(true);
            setSubmitError(null);
            reset();
        } catch (error: any) {
            const errorMessage =
                error.response?.data?.errors?.join(", ") ||
                error.response?.data?.error ||
                "Error sending email";
            setSubmitError(errorMessage);
            setIsSubmitted(false);
        }
    };

    const handleReset = () => {
        setIsSubmitted(false);
        reset();
        setSubmitError(null);
    };

    return (
        <>
            {isSubmitted ? (
                <div className="max-w-2xl mx-auto p-8 bg-green-50 border border-green-200 rounded-lg text-center">
                    <div className="text-green-600 text-5xl mb-4">✓</div>
                    <h3 className="text-2xl font-semibold text-green-800 mb-4">
                        Form submitted!
                    </h3>
                    <p className="text-green-600 mb-4">
                        Thank you for your request. We will contact you shortly.
                    </p>
                    <button
                        onClick={handleReset}
                        className="bg-[#FFAE80] py-2 px-4 border rounded-lg hover:bg-[#FF8D4D] focus:outline-none focus:ring-2 focus:ring-[#FF8D4D] transition duration-200 font-medium text-[16px]"
                    >
                        Submit Another
                    </button>
                </div>
            ) : (
                <div className="w-[1280px] border-2 px-[80px] py-[100px] bg-white rounded-md shadow-[5px_5px_1px_black] relative">
                    <div className="absolute flex gap-4 -top-8 left-110">
                        <a
                            href="https://www.facebook.com"
                            className="border-2 py-[16px] px-[50px] rounded-md bg-[#FFDECC]"
                        >
                            <FaFacebook className="w-[26px] h-[26px]" />
                        </a>
                        <a
                            href="https://x.com/"
                            className="border-2 py-[16px] px-[50px] rounded-md bg-[#FFDECC]"
                        >
                            <FaTwitter className="w-[26px] h-[26px]" />
                        </a>
                        <a
                            href="https://ru.linkedin.com/"
                            className="border-2 py-[16px] px-[50px] rounded-md bg-[#FFDECC]"
                        >
                            <FaLinkedin className="w-[26px] h-[26px]" />
                        </a>
                    </div>
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6"
                        noValidate
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-[20px] font-semibold mb-[14px]"
                                >
                                    Parent Name
                                </label>
                                <input
                                    {...register("name", {
                                        required: "Parent Name is required",
                                    })}
                                    id="name"
                                    className={`w-full bg-[#FFFCFA] p-[24px] border rounded-lg focus:outline-none focus:ring-2 text-[16px] font-medium ${
                                        errors.name
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-orange-400"
                                    }`}
                                    placeholder="Enter Parent Name"
                                />
                                {errors.name && (
                                    <p className="mt-2 text-red-500 text-sm">
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-[20px] font-semibold mb-[14px]"
                                >
                                    Email Address
                                </label>
                                <input
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /\S+@\S+\.\S+/,
                                            message: "Invalid email format",
                                        },
                                    })}
                                    id="email"
                                    type="email"
                                    className={`w-full bg-[#FFFCFA] p-[24px] border rounded-lg focus:outline-none focus:ring-2 text-[16px] font-medium ${
                                        errors.email
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-orange-400"
                                    }`}
                                    placeholder="Enter Email Address"
                                />
                                {errors.email && (
                                    <p className="mt-2 text-red-500 text-sm">
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label
                                    htmlFor="phone"
                                    className="block text-[20px] font-semibold mb-[14px]"
                                >
                                    Phone Number
                                </label>
                                <input
                                    {...register("phone", {
                                        required: "Phone Number is required",
                                        pattern: {
                                            value: /^\+?\d{10,15}$/,
                                            message:
                                                "Phone number must be 10-15 digits, optional leading +",
                                        },
                                    })}
                                    id="phone"
                                    type="tel"
                                    className={`w-full bg-[#FFFCFA] p-[24px] border rounded-lg focus:outline-none focus:ring-2 text-[16px] font-medium ${
                                        errors.phone
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-orange-400"
                                    }`}
                                    placeholder="Enter Phone Number"
                                />
                                {errors.phone && (
                                    <p className="mt-2 text-red-500 text-sm">
                                        {errors.phone.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label
                                    htmlFor="studentName"
                                    className="block text-[20px] font-semibold mb-[14px]"
                                >
                                    Student Name
                                </label>
                                <input
                                    {...register("studentName", {
                                        required: "Student Name is required",
                                    })}
                                    id="studentName"
                                    className={`w-full bg-[#FFFCFA] p-[24px] border rounded-lg focus:outline-none focus:ring-2 text-[16px] font-medium ${
                                        errors.studentName
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-orange-400"
                                    }`}
                                    placeholder="Enter Student Name"
                                />
                                {errors.studentName && (
                                    <p className="mt-2 text-red-500 text-sm">
                                        {errors.studentName.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label
                                    htmlFor="studentAge"
                                    className="block text-[20px] font-semibold mb-[14px]"
                                >
                                    Student Age
                                </label>
                                <input
                                    {...register("studentAge", {
                                        required: "Student Age is required",
                                        min: {
                                            value: 3,
                                            message: "Age must be 3 or older",
                                        },
                                        max: {
                                            value: 18,
                                            message:
                                                "Age must be 18 or younger",
                                        },
                                    })}
                                    id="studentAge"
                                    type="number"
                                    className={`w-full bg-[#FFFCFA] p-[24px] border rounded-lg focus:outline-none focus:ring-2 text-[16px] font-medium ${
                                        errors.studentAge
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-orange-400"
                                    }`}
                                    placeholder="Enter Student Age"
                                />
                                {errors.studentAge && (
                                    <p className="mt-2 text-red-500 text-sm">
                                        {errors.studentAge.message}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label
                                    htmlFor="program"
                                    className="block text-[20px] font-semibold mb-[14px]"
                                >
                                    Program of Interest
                                </label>
                                <select
                                    {...register("program", {
                                        required: "Please select a program",
                                    })}
                                    id="program"
                                    className={`w-full bg-[#FFFCFA] p-[24px] border rounded-lg focus:outline-none focus:ring-2 text-[16px] font-medium ${
                                        errors.program
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-orange-400"
                                    }`}
                                >
                                    <option value="">Select Program</option>
                                    {programs.map((program) => (
                                        <option key={program} value={program}>
                                            {program}
                                        </option>
                                    ))}
                                </select>
                                {errors.program && (
                                    <p className="mt-2 text-red-500 text-sm">
                                        {errors.program.message}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div>
                            <label
                                htmlFor="message"
                                className="block text-[20px] font-semibold mb-[14px]"
                            >
                                Message
                            </label>
                            <textarea
                                {...register("message", {
                                    required: "Message is required",
                                    minLength: {
                                        value: 10,
                                        message:
                                            "Message must be at least 10 characters",
                                    },
                                })}
                                id="message"
                                rows={4}
                                className={`w-full bg-[#FFFCFA] p-[24px] border rounded-lg focus:outline-none focus:ring-2 text-[16px] font-medium ${
                                    errors.message
                                        ? "border-red-500 focus:ring-red-500"
                                        : "border-gray-300 focus:ring-orange-400"
                                }`}
                                placeholder="Enter your Message (minimum 10 characters)"
                            />
                            {errors.message && (
                                <p className="mt-2 text-red-500 text-sm">
                                    {errors.message.message}
                                </p>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-[#FFAE80] py-[24px] border rounded-lg hover:bg-[#FF8D4D] focus:outline-none focus:ring-2 cursor-pointer focus:ring-[#FF8D4D] focus:ring-offset-2 transition duration-200 font-medium text-[20px] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? "Submitting..." : "Submit"}
                        </button>
                        {(Object.keys(errors).length > 0 || submitError) && (
                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-red-600 font-semibold">
                                    Please fix the following errors:
                                </p>
                                <ul className="list-disc list-inside mt-2 text-red-600">
                                    {Object.values(errors).map(
                                        (error, index) => (
                                            <li key={index}>{error.message}</li>
                                        )
                                    )}
                                    {submitError && <li>{submitError}</li>}
                                </ul>
                            </div>
                        )}
                    </form>
                </div>
            )}
        </>
    );
};
