import { readData, saveData } from "@/utils/jsonManager";
import { Bookmark } from "../../../../data/type";
import { sendResponse } from "@/utils/responseGenerator";
import { NextRequest } from "next/server";

export const GET = async () => {
  const data = await readData("bookmark");
  return sendResponse({
    data,
  });
};

export const POST = async (req: NextRequest) => {
  try {
    const body: Bookmark = await req.json();

    if (body?.link) {
      const data = await readData("bookmark");
      const bookmarks = [...(data?.bookmarks || []), body];

      saveData("bookmark", {
        ...data,
        bookmarks,
      });

      return sendResponse({
        status: 201,
        data: bookmarks,
        message: "Bookmark saved successfully",
      });
    }
  } catch (err) {
    console.error(err);
  }

  return sendResponse({
    error: "INVALID_REQUEST",
  });
};
