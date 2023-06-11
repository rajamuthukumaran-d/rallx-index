import { IconProp, SizeProp } from "@fortawesome/fontawesome-svg-core";

export type ButtonProps = {
  name: string;
  icon: IconProp;
  size?: SizeProp;
  isDark?: boolean;
};
