"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { BaseText, SmallText } from "@/components/ui/text";
import {
  LazyMotion,
  domAnimation,
  m as motion,
  AnimatePresence,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ToggleTheme from "@/components/buttons/ToggleTheme";
import LanguageSelector from "@/components/buttons/LanguageSelector";
import { useRouter, usePathname } from "next/navigation";
import { useAllowScrollWithBackup } from "@/hooks/useAllowScrollWithBackup";
import { cn } from "@/lib/utils";

import { RxCross1, RxHamburgerMenu } from "react-icons/rx";
import { FaAngleRight } from "react-icons/fa6";
import GithubIcon from "@/components/icons/GithubIcon";
import LinkedinIcon from "@/components/icons/LinkedinIcon";

import { useTranslation } from "react-i18next";

// Scroll distance (px) after which the navbar collapses into a floating bar
const SCROLL_THRESHOLD = 70;

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

const Navbar = () => {
  // Translation
  const { t } = useTranslation();
  // The rest
  const { activateScroll, deactivateScroll } = useAllowScrollWithBackup(true);
  const links = [
    { path: "/", text: "navbar:home", paths: ["/", "/en", "/es", "/ua"] },
    // { path:'https://learn.vlamaz.com', text: 'navbar:blog', paths: ['/blog', '/en/blog','/es/blog','/ua/blog'] },
    {
      path: "/background",
      text: "navbar:projects",
      paths: [
        "/background",
        "/en/background",
        "/es/background",
        "/ua/background",
      ],
    },
    // { path:'/about', text: 'navbar:about', paths: ['/about', '/en/about','/es/about','/ua/about'] },
    {
      path: "/contact",
      text: "navbar:contact",
      paths: ["/contact", "/en/contact", "/es/contact", "/ua/contact"],
    },
  ];
  const router = useRouter();
  const currentPath = usePathname();
  //"Blog", "Projects", "About", "Contact"
  const [activeSidebar, setActiveSidebar] = useState(false);

  const handleRoute = (path: string) => {
    if (activeSidebar) {
      activateScroll();
      router.push(path);
    } else {
      router.push(path);
    }
    setActiveSidebar(!activeSidebar);
  };
  const handleBurger = (isActiveSidebar: boolean) => {
    if (isActiveSidebar) {
      deactivateScroll();
    } else {
      activateScroll();
    }
  };
  const burger = (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => {
        const newActive = !activeSidebar;
        handleBurger(newActive);
        setActiveSidebar(newActive);
      }}
      aria-label="Burger button"
      className="rounded-full"
    >
      {activeSidebar ? (
        <RxCross1 className="size-5" />
      ) : (
        <RxHamburgerMenu className="size-5" />
      )}
    </Button>
  );

  // Collapses the PC navbar into a floating, rounded bar once the page is
  // scrolled. Read through useSyncExternalStore so the initial value is correct
  // after a reload in the middle of the page (server snapshot: not scrolled).
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLL_THRESHOLD,
    () => false,
  );

  return (
    <div className="relative w-full z-[8000]">
      {/* PC Navbar: full width at the top, floating rounded bar once scrolled */}
      <div className="pointer-events-none fixed top-0 left-0 right-0 flex justify-center">
        <div
          className={cn(
            `pointer-events-auto flex justify-center backdrop-blur-3xl
            bg-[color:var(--background)/.9] border-b sm:border`,
            // The transition of the destination state is the one that applies,
            // so collapsing is quick and returning to the top is slower/delayed.
            scrolled
              ? `transition-all duration-300 ease-out
                 border-[var(--background-2)] w-full
                 sm:w-[calc(100%-1.5rem)] sm:max-w-[1280px] sm:mt-2 sm:rounded-2xl`
              : `transition-all duration-400 ease-in-out delay-50
                 border-transparent w-full max-w-full mt-0 rounded-none`,
          )}
        >
          <div
            className="grid grid-cols-2 md:grid-cols-[150px_1fr_150px]
                w-full max-w-screen-2xl items-center
                gap-2 md:gap-10 px-6 md:px-10 py-3.5"
          >
            {/* <Button 
                        className='relative h-[40px] w-fit min-h-[40px] min-w-[40px] 
                            p-[2px] border-[2px] border-[var(--background-2)] rounded-full flex 
                            items-center justify-center
                        '
                        variant='light'
                        onPress={()=>{router.push('/')}}
                    >
                        <Image
                            alt="Logo"
                            src={'/logo.webp'}
                            width={32}
                            height={32}
                            className="relative"
                        />
                    </Button> */}
            {/* h-[32px] w-fit min-h-[32px] min-w-[32px]  */}
            <Button
              asChild
              variant="ghost"
              size="md"
              className="relative w-fit min-w-[40px] p-0 pr-2 pl-0.5 gap-1"
            >
              <Link href="/">
                {/* h-[32px] w-[32px] min-h-[32px] min-w-[32px] */}
                <div
                  className="relative
                              relative h-[40px] w-[40px] min-h-[40px] min-w-[40px]
                              rounded-full"
                >
                  <Image
                    alt="Logo"
                    src={"/icons/logo.webp"}
                    fill
                    sizes="40px"
                    className="absolute w-full h-full object-fit"
                  />
                </div>
                <span className="secondary-font relative">Vlamaz</span>
              </Link>
            </Button>

            {/* Links */}
            <div className="relative hidden md:flex items-center justify-center">
              {links?.map((link, key) => {
                return (
                  <Button
                    asChild
                    variant="ghost"
                    size="md"
                    key={key}
                    className={`hover:text-[var(--foreground-2)]
                                    ${
                                      link?.paths.includes(currentPath)
                                        ? "text-[var(--foreground-2)]"
                                        : "text-[var(--foreground-3)]"
                                    }
                                `}
                  >
                    <Link href={link?.path} onClick={() => activateScroll()}>
                      <SmallText color="inherit" weight="medium">
                        {t(link?.text)}
                      </SmallText>
                    </Link>
                  </Button>
                );
              })}
            </div>
            {/* </div> */}
            {/* Burger */}
            <div className="relative flex flex-row gap-2 items-center justify-end">
              <div className="relative hidden md:flex flex-row gap-2 items-center">
                <GithubIcon
                  isExternal
                  white
                  href="https://github.com/SrVladyslav"
                />
                <LinkedinIcon
                  isExternal
                  white
                  href="https://www.linkedin.com/in/vladyslav-mazurkevych/"
                />
              </div>
              <LanguageSelector />
              <ToggleTheme />
              <div className="flex md:hidden">{burger}</div>
            </div>
          </div>
        </div>
      </div>
      {/* Active sidebar */}
      <LazyMotion features={domAnimation}>
        <AnimatePresence>
          {activeSidebar && (
            <motion.div
              key="1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.2,
              }}
              className="fixed top-0 left-0 w-full h-full bg-[var(--semitransparent-bg)]
                    flex justify-end
                "
            >
              <motion.div
                key="2"
                tabIndex={-1}
                initial={{ x: "105%" }}
                animate={{ x: "0%" }}
                exit={{ x: "105%" }}
                transition={{
                  duration: 0.3,
                  ease: "linear",
                }}
                className="relative h-full bg-[var(--background)] z-1
                        w-full max-w-full sm:max-w-[60%] duration-75 flex flex-col
                    "
              >
                <div className="relative w-full flex justify-between items-center py-3 sm:py-4 px-5">
                  <div className="relative flex flex-row items-center gap-2">
                    {/* <LanguageSelector/> */}
                    {/* <ToggleTheme/> */}
                  </div>
                  {burger}
                </div>
                {/* Links */}
                <div className="relative overflow-x-hidden overflow-y-auto px-5 py-2 grow">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-[var(--background-2)]" />
                  <div className="relative w-full flex flex-col gap-3 pt-10">
                    {links?.map((link, key) => {
                      return (
                        <Button
                          key={key}
                          variant="ghost"
                          size="md"
                          className={`hover:text-[var(--foreground-2)] h-auto py-3 w-full
                                        ${
                                          link?.paths.includes(currentPath)
                                            ? "text-[var(--foreground-2)]"
                                            : "text-[var(--foreground-3)]"
                                        }
                                    `}
                          onClick={() => {
                            handleRoute(link?.path);
                          }}
                        >
                          <div
                            className="relative w-full py-2 md:py-3 items-center
                                        flex flex-row justify-between"
                          >
                            <BaseText color="inherit" weight="medium">
                              {t(link?.text)}
                            </BaseText>
                            <FaAngleRight />
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </div>
                {/* Social networks */}
                <div className="relative w-full pt-10 px-5 pb-14 flex justify-center items-center gap-3">
                  <div
                    className="absolute top-0 left-0 w-full
                            h-[2px] bg-[var(--background-2)]"
                  />
                  <GithubIcon
                    isExternal
                    white
                    href="https://github.com/SrVladyslav"
                  />
                  <LinkedinIcon
                    isExternal
                    white
                    href="https://www.linkedin.com/in/vladyslav-mazurkevych/"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </LazyMotion>
    </div>
  );
};

export default Navbar;
