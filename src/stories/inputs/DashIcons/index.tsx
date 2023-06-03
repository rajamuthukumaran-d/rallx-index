import React from "react";
import { DashIconProps } from "./type";
import { ReactChild } from "@/types/common";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";

const DashIcons: React.FC<DashIconProps & ReactChild> = ({
  icon,
  name,
  url,
  className,
  iconClassName,
  openInNewTab,
  customBg,
  customSize,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (url) {
      window.open(url, "_blank");
    }
  };

  return (
    <a
      title={name}
      href={url}
      target={openInNewTab ? "_blank" : undefined}
      rel="noopener noreferrer"
      className={clsx(
        "rounded-full",
        "inline-flex items-center justify-center",
        !customSize && "h-20 w-20",
        !customBg && "bg-gray-200 hover:bg-gray-300",
        className
      )}
    >
      <FontAwesomeIcon
        icon={icon}
        className={clsx(
          iconClassName ? iconClassName : "h-9 w-9",
          "text-white"
        )}
      />
    </a>
  );
};

export default DashIcons;
