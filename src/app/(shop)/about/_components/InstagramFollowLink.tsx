"use client";

import { InstagramIcon } from "@/components/shop/InstagramIcon";
import { buttonClasses } from "@/components/ui/button-styles";
import { instagramHandle, useStoreSettings } from "@/context/StoreSettingsContext";

export function InstagramFollowLink() {
  const settings = useStoreSettings();
  return (
    <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "lg")}>
      <InstagramIcon className="size-4" />
      Follow {instagramHandle(settings.instagram)}
    </a>
  );
}
