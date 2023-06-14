import Image from "next/image";
import Dock from "./Dock";
import { BookmarkRes } from "./api/bookmark/constants";
import { HOST_URL } from "../../host_config";
import clsx from "clsx";
import SilentButton from "@/stories/inputs/SilentButton";

const getBookmarks = async () => {
  try {
    const res = await fetch(`${HOST_URL}/api/bookmark`, {
      method: "GET",
      cache: "no-store",
    });
    const resData: BookmarkRes = await res.json();
    if (resData?.data?.length) {
      return resData.data;
    }
  } catch (err) {
    console.error(err);
  }

  return [];
};

export default async function Home() {
  const bookmarks = await getBookmarks();

  return (
    <main
      className={clsx(
        "flex flex-col items-center justify-end relative",
        "px-24 py-8 min-h-screen",
        `bg-[url(https://source.unsplash.com/collection/1163637/3440x1440)] bg-cover bg-no-repeat`
      )}
    >
      <div className="fixed top-0 right-0">
        <SilentButton icon="plus-circle" name="Add bookmark" />
      </div>
      <div>
        <Dock bookmarks={bookmarks} />
      </div>
    </main>
  );
}
