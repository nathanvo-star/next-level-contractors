import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
    return (
        <div className={cn("flex items-center gap-2", className)}>
            <svg
                width="40"
                height="40"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-electric-cyan"
            >
                <path
                    d="M50 5 L95 95 L5 95 Z"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                />
                <path
                    d="M30 80 L30 40 L50 20 L70 40 L70 80"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                />
            </svg>
            <span className="font-display font-bold text-xl tracking-wider text-white">
                NEXT LEVEL
            </span>
        </div>
    );
};
