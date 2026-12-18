import Image from "next/image";
import { cn } from "@/lib/utils";

type AppStoreBadgeProps = {
  appName: string;
  url: string;
  size?: "sm" | "md";
  className?: string;
};

// Apple's official "Download on the App Store" artwork, served unmodified as the guidelines require.
const badgeSizes = {
  sm: { width: 108, height: 36 },
  md: { width: 132, height: 44 },
} as const;

export function AppStoreBadge({ appName, url, size = "md", className }: AppStoreBadgeProps) {
  const { width, height } = badgeSizes[size];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${appName}をApp Storeでダウンロード（新しいタブで開く）`}
      className={cn(
        "inline-flex w-fit shrink-0 rounded-[0.6rem] transition-opacity duration-200 hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
        className
      )}
    >
      <Image
        src="/images/badges/download-on-the-app-store.svg"
        alt=""
        width={width}
        height={height}
        unoptimized
        className="block h-auto"
        style={{ width, height }}
      />
    </a>
  );
}
