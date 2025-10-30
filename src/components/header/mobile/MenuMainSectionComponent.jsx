import { PopoverButton } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { NavLink } from "react-router-dom"; // Make sure it's react-router-dom

const activeNavLink = (isActive) => {
    const base = "block rounded-md px-3 py-2 text-base font-medium transition-colors";
    const hover = "hover:bg-gray-100 hover:text-gray-800";

    return isActive
        ? `${base} bg-slate-300 text-gray-900 ${hover}`
        : `${base} bg-slate-400 text-slate-100 ${hover}`;
};

function MenuMainSectionComponent() {
    return (
        <div className="pt-3 pb-2">
            <div className="flex items-center justify-between px-4">
                {/* Logo */}
                <div>
                    <img alt="Your Company" src="/images/logo.png" className="h-12 w-auto" />
                </div>

                {/* Close Button */}
                <div className="-mr-2">
                    <PopoverButton className="relative inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:ring-inset">
                        <span className="absolute -inset-0.5" />
                        <span className="sr-only">Close menu</span>
                        <XMarkIcon aria-hidden="true" className="size-6" />
                    </PopoverButton>
                </div>
            </div>

            {/* Menu Items */}
            <div className="mt-3 space-y-1 px-2">
                {[
                    { to: "/user/register", label: "register", end: true },
                    { to: "##", label: "Profile" },
                    { to: "###", label: "Resources" },
                    { to: "####", label: "Company Directory" },
                    { to: "######", label: "Openings" },
                ].map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) => activeNavLink(isActive)}
                    >
                        {item.label}
                    </NavLink>
                ))}
            </div>
        </div>
    );
}

export default MenuMainSectionComponent;