import { cn } from "@/lib/utils";

// Re-add import since we are using Image again
import Image from "next/image";

export const Logo = ({ className }: { className?: string }) => {
    return (
        <div className={cn("relative aspect-square", className)}>
            <Image
                src="/Photos/logo_icon_full.png"
                alt="Next Level Contractors"
                fill
                className="object-contain"
                priority
            />
        </div>
    );
};
