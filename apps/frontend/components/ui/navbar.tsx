import { Bell } from "lucide-react";
import Logo from "../Logo";

export default function Navbar() {
  return (
    <div className="flex items-center justify-between py-4.5 px-8 shadow-sm">
      <div className="flex items-center gap-3">
        <Logo />
        <h1 className="text-xl font-medium">WOXA Wealth Tracker</h1>
      </div>
      <div className="flex items-center gap-6">
        <Bell className="w-4 h-4" />
      </div>
    </div>
  );
}
