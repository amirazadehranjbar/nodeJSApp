import React from 'react'
import {PopoverBackdrop, PopoverButton, PopoverPanel} from "@headlessui/react";
import {BellIcon, XMarkIcon} from "@heroicons/react/24/outline";

// region data
const user = {
    name: 'amir azadeh ranjbar',
    email: 'amirazadehranjbar@gmail.com',
    imageUrl:
        "https://www.citypng.com/public/uploads/preview/transparent-hd-white-male-user-profile-icon-701751695035030pj3izxn7kh.png",
}
const userNavigation = [
    {name: 'Your Profile', href: '#'},
    {name: 'Settings', href: '#'},
    {name: 'Sign out', href: '#'},
]
// endregion

function HeaderMobile() {
    return (
        <div className="lg:hidden">
            <PopoverBackdrop
                transition
                className="fixed inset-0 z-20 bg-black/25 duration-150 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in"
            />

            <PopoverPanel
                focus
                transition
                className="absolute inset-x-0 top-0 z-30 mx-auto w-full max-w-3xl origin-top transform p-2 transition duration-150 data-closed:scale-95 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in"
            >
                <div className="divide-y divide-gray-200 rounded-lg bg-white ring-1 shadow-lg ring-black/5">
                    <div className="pt-3 pb-2">
                        <div className="flex items-center justify-between px-4">
                            <div>
                                <img
                                    alt="Your Company"
                                    src="https://tailwindui.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                                    className="h-8 w-auto"
                                />
                            </div>
                            <div className="-mr-2">
                                <PopoverButton
                                    className="relative inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden focus:ring-inset">
                                    <span className="absolute -inset-0.5"/>
                                    <span className="sr-only">Close menu</span>
                                    <XMarkIcon aria-hidden="true" className="size-6"/>
                                </PopoverButton>
                            </div>
                        </div>
                        <div className="mt-3 space-y-1 px-2">
                            <a
                                href="#"
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                            >
                                Home
                            </a>
                            <a
                                href="#"
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                            >
                                Profile
                            </a>
                            <a
                                href="#"
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                            >
                                Resources
                            </a>
                            <a
                                href="#"
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                            >
                                Company Directory
                            </a>
                            <a
                                href="#"
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                            >
                                Openings
                            </a>
                        </div>
                    </div>
                    <div className="pt-4 pb-2">
                        <div className="flex items-center px-5">
                            <div className="shrink-0">
                                <img alt="" src={user.imageUrl} className="size-10 rounded-full"/>
                            </div>
                            <div className="ml-3 min-w-0 flex-1">
                                <div className="truncate text-base font-medium text-gray-800">{user.name}</div>
                                <div className="truncate text-sm font-medium text-gray-500">{user.email}</div>
                            </div>
                            <button
                                type="button"
                                className="relative ml-auto shrink-0 rounded-full bg-white p-1 text-gray-400 hover:text-gray-500 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-hidden"
                            >
                                <span className="absolute -inset-1.5"/>
                                <span className="sr-only">View notifications</span>
                                <BellIcon aria-hidden="true" className="size-6"/>
                            </button>
                        </div>
                        <div className="mt-3 space-y-1 px-2">
                            {userNavigation.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </PopoverPanel>
        </div>
    )
}

export default HeaderMobile
