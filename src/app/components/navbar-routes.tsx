"use client";

import { usePathname } from "next/navigation";
import React from "react";
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";
import Link from "next/link";
import { SearchInput } from "./search-input";

const NavbarRoutes = () => {
  const pathName = usePathname();

  const isTeacherPage = pathName.startsWith("/dashboard/learning/teacher");
  const isPlayerPage = pathName.includes("/dashboard/learning/courses");
  const isSearchPage = pathName ==="/dashboard/learning/explore"

  return (
    <>
    {
      isSearchPage && (
       <div className="hidden md:block">
        <SearchInput />
       </div>
      )
    }
    <div className="flex gap-x-2 ml-auto">
      {isTeacherPage || isPlayerPage ? (
        <Link href="/dashboard">
          <Button size="sm" variant="ghost">
          <LogOut className="h-4 w-4 mr-2" />
Salir
          </Button>
        </Link>
      ) : (
        <Link href="/dashboard/teacher/courses">
          <Button size="sm" variant="ghost">
            Teacher Mode
          </Button>
        </Link>
      )}
    </div>
    </>
  );
};

export default NavbarRoutes;
