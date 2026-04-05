import { useState } from "react";

function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  const menu = ["Dashboard", "Articles", "Settings"];

  return (
    <div className="w-52 bg-white h-full p-4 border-r">
      {menu.map((item) => (
        <div
          key={item}
          onClick={() => setActive(item)}
          className={`p-2 cursor-pointer rounded mb-2 ${
            active === item
              ? "bg-[#4F46E5] text-white"
              : "hover:bg-gray-200"
          }`}
        >
          {item}
        </div>
      ))}
    </div>
  );
}

export default Sidebar;