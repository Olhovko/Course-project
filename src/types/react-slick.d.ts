declare module 'react-slick' {
    import { ComponentType } from 'react';

    export interface Settings {
        dots?: boolean;
        infinite?: boolean;
        speed?: number;
        slidesToShow?: number;
        slidesToScroll?: number;
        autoplay?: boolean;
        autoplaySpeed?: number;
        pauseOnHover?: boolean;
        responsive?: Array<{
            breakpoint: number;
            settings: Partial<Settings>;
        }>;
    }

    const Slider: ComponentType<Settings>;
    export default Slider;
}