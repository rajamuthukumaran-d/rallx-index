/* eslint-disable @next/next/no-img-element */
import React, { useMemo } from "react";
import { DashIconProps } from "./type";
import { ReactChild } from "@/types/common";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";
import { IconProp } from "@fortawesome/fontawesome-svg-core";

const DashIcon: React.FC<DashIconProps & ReactChild> = ({
  icon,
  name,
  url,
  isDark,
  className,
  iconType,
  iconClassName,
  nameTagClassName,
  openInNewTab,
  customBg,
  customSize,
  showName,
}) => {
  const link = useMemo(() => {
    const hasProtocal =
      url?.startsWith("http://") || url?.startsWith("https://");
    return hasProtocal ? url : `http://${url}`;
  }, [url]);

  let RenderIcon;
  const iconClass = clsx(
    iconClassName ? iconClassName : "h-9 w-9",
    "text-white"
  );

  if (icon) {
    switch (iconType) {
      case "fontawesome":
        {
          RenderIcon = (
            <FontAwesomeIcon icon={icon as IconProp} className={iconClass} />
          );
        }
        break;
      case "custom":
        {
          RenderIcon = (
            <img src={icon as string} alt={name} className={iconClass} />
          );
        }
        break;
      default: {
        RenderIcon = <FontAwesomeIcon icon="gear" className={iconClass} />;
      }
    }
  } else {
    RenderIcon = <FontAwesomeIcon icon="gear" className={iconClass} />;
  }

  return (
    <div className="inline-flex flex-col justify-center items-center mx-2">
      <a
        title={name}
        href={link}
        target={openInNewTab ? "_blank" : undefined}
        rel="noopener noreferrer"
        className={clsx(
          "rounded-full",
          "inline-flex items-center justify-center transition-all",
          !customSize && "h-20 w-20",
          !customBg && "bg-gray-700 hover:bg-gray-600",
          className
        )}
      >
        {RenderIcon}
      </a>
      {showName && name && (
        <span
          className={clsx(
            "leading-8 text-sm font-semibold",
            isDark ? "text-white" : "text-black",
            nameTagClassName
          )}
        >
          {name}
        </span>
      )}
    </div>
  );
};

export default DashIcon;
