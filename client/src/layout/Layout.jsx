import { NavLink, Outlet } from "react-router-dom";
import { MdLibraryAdd } from "react-icons/md";
import { IoMdList } from "react-icons/io";

const Layout = () => {
  const sidebarLinks = [
    {
      name: "List Items",
      path: "/",
      icon: <IoMdList className="text-gray-800" />,
    },
    {
      name: "Add Qeuipment",
      path: "/add-equipment",
      icon: <MdLibraryAdd className="text-gray-800" />,
    },
    {
      name: "Equipment List",
      path: "/equipment-list",
      icon: <IoMdList className="text-gray-800" />,
    },
  ];

  return (
    <>
      <div className="flex">
        <div className="md:w-64 w-16 border-r h-[95vh] text-base border-gray-300 pt-4 flex flex-col transition-all duration-300">
          {sidebarLinks.map((item) => (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/"}
              className={({ isActive }) => `flex items-center py-3 px-4 gap-3 
                            ${
                              isActive
                                ? "border-r-4 md:border-r-[6px] bg-primary/10 border-primary text-text"
                                : "hover:bg-gray-100/90 border-white"
                            }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <p className="md:block hidden text-center">{item.name}</p>
            </NavLink>
          ))}
        </div>
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
