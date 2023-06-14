import React from "react";
import { ButtonProps } from "./type";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";

const SilentButton: React.FC<ButtonProps> = ({ name, icon, isDark, size }) => {
  return (
    <button title={name}>
      <FontAwesomeIcon
        icon={icon}
        size={size || "2x"}
        color={isDark ? "#fff" : "#000"}
      />
    </button>
  );
};

export default SilentButton;
