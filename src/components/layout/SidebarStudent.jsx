import {
    Home,
    BookOpen,
    FileText,
    CheckSquare,
    FolderKanban,
    CalendarCheck,
    Library,
    Users,
    Settings,
} from "lucide-react";
import logo from "../../assets/PadhaiHub-brand-kit/png/horizontal-primary-1200.png";
import { useState } from "react";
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
                <div className='flex flex-col gap-6'>
                    <div className="px-2 pt-1">
                        <img
                            src={logo}
                            alt="PadhaiHub Logo"
                            className="h-8 w-auto"
                        />
                    </div>

                    <button key={item.id} onClick={()=>{}}></button>

                </div>

                {/* profile card */}
            </aside>
        </>
    );
};
export default SidebarStudent;
