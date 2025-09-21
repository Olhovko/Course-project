import type { RoomItemType } from "../../../../../types/roomItemType";

export const ClassroomComponent = ({ image }: RoomItemType) => {
    return (
        <div className="w-[1280px]">
            <img
                src={image}
                alt="classroom photo"
                className="object-cover cursor-pointer w-[270px] h-full"
            />
        </div>
    );
};

export const ClassroomComponentSelected = ({ image }: RoomItemType) => {
    return (
        <div>
            <img src={image} alt="classroom photo" className="h-[512px]" />
        </div>
    );
};
