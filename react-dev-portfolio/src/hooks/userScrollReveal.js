import { useEffect, useState, useRef } from "react";

const useScrollReveal = (options) => {
    const {
        threshold = 0.1,
        rootMargin = "0px"
    } = options;
    
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold,
                rootMargin
            }
        );

        observer.observe(ref.current);

        return () => {  
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [threshold, rootMargin]);

    return { ref, isVisible };
};

export default useScrollReveal;
