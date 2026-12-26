"use client";
import Icon from "@/components/Icon";
import Link from "@/components/Link";
import { DOWNLOAD, ROUTES } from "@/lib/config";
import { useOS } from "@/lib/useOS";

const TARGETS = {
  mac: { href: DOWNLOAD.mac, label: "Download for Mac" },
  windows: { href: DOWNLOAD.windows, label: "Download for Windows" },
  other: { href: ROUTES.download, label: "Download" },
};

/** Links straight to the visitor's installer, or to /download when there isn't one (or before we know). */
export default function DownloadButton({ className = "" }: { className?: string }) {
  const { href, label } = TARGETS[useOS() ?? "other"];
  return (
    <Link href={href} className={`btn btn-lg btn-brand ${className}`}>
      <Icon name="download" />
      {label}
    </Link>
  );
}
