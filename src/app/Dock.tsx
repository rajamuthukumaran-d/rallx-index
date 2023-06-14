import DashIcon from "@/stories/inputs/DashIcon";
import { Bookmark } from "../../data/type";
import { BookmarkRes } from "./api/bookmark/constants";

const Dock: React.FC<{ bookmarks: Bookmark[] }> = ({ bookmarks }) => {
  return (
    <div>
      {bookmarks.map((bookmark, index) => (
        <DashIcon
          key={index}
          icon={bookmark?.icon}
          url={bookmark.link}
          name={bookmark.name}
          iconType={bookmark.iconType}
          showName
        />
      ))}
    </div>
  );
};

export default Dock;
