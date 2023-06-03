export type DataFiles = "bookmark" | "config";

export type Bookmark = {
  link: string;
  icon?: string;
  background?: string;
};

export type Config = {
  dashboard: {
    iconsSize?: number;
    defaultIconBackground?: string;
    background?: string;
  };
  apis: Record<string, string>;
};
