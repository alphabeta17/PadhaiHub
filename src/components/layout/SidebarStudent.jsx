import {
  BookOpen,
  CalendarCheck,
  CheckSquare,
  FileText,
  FolderKanban,
  Home,
  Library,
  Settings,
  Users,
} from "lucide-react";
import { useState } from "react";
import logo from "../../assets/PadhaiHub-brand-kit/png/horizontal-primary-1200.png";
const menuItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "courses", label: "My Courses", icon: BookOpen },
  { id: "notes", label: "Notes", icon: FileText },
  { id: "tests", label: "Tests", icon: CheckSquare },
  { id: "assignments", label: "Assignments", icon: FolderKanban },
  { id: "attendance", label: "Attendance", icon: CalendarCheck },
  { id: "resources", label: "Resources", icon: Library },
  { id: "community", label: "Community", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
];
const SidebarStudent = () => {
  const [activeTab, setActiveTab] = useState("home");
  return (
    <>
      <aside className="w-64 shrink-0 sticky top-0 h-screen bg-[#FFFDF9] border-r border-stone-200/70 flex flex-col justify-between p-5">
        <div className="flex flex-col gap-6">
          <div className="px-2 pt-1">
            <img src={logo} alt="PadhaiHub Logo" className="h-8 w-auto" />
          </div>

          {/* Sidebar Buttons */}
          <nav className="flex flex-col gap-6 pt-10">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={
                    'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm {isActive? "bg-[#ED4015]/10 text-black font-semibold":"text-stone-600 hover:bg-stone-100 hover:text-stone-900"}'
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span> {item.label} </span>
                </button>
              );
            })}
          </nav>

          {/* <button key={item.id} onClick={() => { }}></button> */}
        </div>

        <div className="flex items-center gap-3 pt-4 border-stone-200/70 px-2">
          <div className="w-9 h-9 text-xs font-bold shrink-0 rounded-full  bg-[#ed4015]  text-white flex items-center justify-center tex">
            AS
          </div>
          <div className="flex flex-col text-left">
            <span></span>
          </div>
        </div>

        {/* profile card */}
      </aside>
    </>
  );
};
export default SidebarStudent;
