import { ChevronDown } from "lucide-react";

const ScrollIndicator = () => {
    return (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 animate-bounce">
            <ChevronDown className="w-8 h-8 text-white" />
        </div>
    );
};

export default ScrollIndicator;
