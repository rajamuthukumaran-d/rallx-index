import React from "react";

const SystemInfo = () => {
  return (
    <div className="fixed top-3 left-3 text-black">
      <div>
        <span className="font-bold mr-1 p-2">CPU:</span>
        <span>0.1%</span>
      </div>
      <div>
        <span className="font-bold mr-1 p-2">MEM:</span>
        <span>6GB / 15.6GB</span>
      </div>
    </div>
  );
};

export default SystemInfo;
