import { RallxResponse } from "@/utils/responseGenerator";
import { Bookmark } from "../../../../data/type";

export type BookmarkRes = RallxResponse<Bookmark[]>;
export const bookmarksRequiredValues = ["name", "link"];
