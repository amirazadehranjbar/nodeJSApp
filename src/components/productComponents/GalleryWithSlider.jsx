import { useEffect, useRef } from 'react';
import { Carousel } from 'flowbite';

function GalleryWithSlider({ images, productId }) {
    const carouselRef = useRef(null);
    const carouselInstance = useRef(null);

    useEffect(() => {
        if (!carouselRef.current || images.length === 0) return;

        // make items array for Flowbite
        const items = images.map((_, index) => ({
            position: index,
            el: carouselRef.current.querySelectorAll('[data-carousel-item]')[index]
        }));

        // setting carousel
        const options = {
            defaultPosition: 0,
            interval: 3000,
            indicators: {
                activeClasses: 'bg-white dark:bg-gray-800',
                inactiveClasses: 'bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800',
                items: items.map((item, index) => ({
                    position: index,
                    el: carouselRef.current.querySelector(`[data-carousel-indicator="${index}"]`)
                }))
            }
        };

        // Initialize carousel
        carouselInstance.current = new Carousel(carouselRef.current, items, options);

        // Cleanup function
        return () => {
            if (carouselInstance.current) {
                carouselInstance.current.pause();
            }
        };
    }, [images]);

    // Handle previous button
    const handlePrev = () => {
        if (carouselInstance.current) {
            carouselInstance.current.prev();
        }
    };

    // Handle next button
    const handleNext = () => {
        if (carouselInstance.current) {
            carouselInstance.current.next();
        }
    };

    if (!images || images.length === 0) {
        return (
            <div className="relative h-56 md:h-96 bg-gray-200 flex items-center justify-center rounded-lg">
                <p className="text-gray-500">No images available</p>
            </div>
        );
    }

    return (
        <div
            id={`carousel-${productId}`}
            ref={carouselRef}
            className="relative w-full"
            data-carousel="slide"
        >
            {/* Carousel wrapper */}
            <div className="relative h-56 overflow-hidden rounded-lg md:h-96">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className={`${index === 0 ? '' : 'hidden'} duration-700 ease-in-out`}
                        data-carousel-item
                    >
                        <img
                            src={image.toString()}
                            className="absolute block w-full h-full object-cover -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"
                            alt={`Product image ${index + 1}`}
                        />
                    </div>
                ))}
            </div>

            {/* Slider indicators */}
            <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3 rtl:space-x-reverse">
                {images.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        className="w-3 h-3 rounded-full"
                        aria-current={index === 0 ? 'true' : 'false'}
                        aria-label={`Slide ${index + 1}`}
                        data-carousel-indicator={index}
                        onClick={() => carouselInstance.current?.slideTo(index)}
                    />
                ))}
            </div>

            {/* Slider controls */}
            <button
                type="button"
                className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                onClick={handlePrev}
            >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
                    <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true"
                         xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                              d="M5 1 1 5l4 4"/>
                    </svg>
                    <span className="sr-only">Previous</span>
                </span>
            </button>
            <button
                type="button"
                className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                onClick={handleNext}
            >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
                    <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true"
                         xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                              d="m1 9 4-4-4-4"/>
                    </svg>
                    <span className="sr-only">Next</span>
                </span>
            </button>
        </div>
    );
}

export default GalleryWithSlider;