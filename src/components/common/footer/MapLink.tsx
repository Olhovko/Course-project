import type { MapLinkType } from "../../../types/mapLinkType";

export const MapLink = ({ lat, lon, zoom, address }: MapLinkType) => {
    const mapUrl = `https://yandex.ru/maps/?pt=${lon},${lat}&z=${zoom}&l=map`;

    return (
        <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#eaa580]"
        >
            {address || "Open on map"}
        </a>
    );
};
