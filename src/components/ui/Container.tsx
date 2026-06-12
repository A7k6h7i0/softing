import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  /** Tighter padding for text-heavy blocks */
  narrow?: boolean;
}

export function Container({ children, className, narrow = false }: ContainerProps) {
  return (
    <div
      className={cn(
        "w-full",
        narrow
          ? "px-4 sm:px-6 md:px-10 lg:px-14"
          : "px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16 2xl:px-20",
        className
      )}
    >
      {children}
    </div>
  );
}
