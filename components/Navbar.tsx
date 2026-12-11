"use client";
import { useRef, useState, useMemo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useScroll } from "@/components/ui/use-scroll";
import { Menu, X, Sun, Moon } from "lucide-react";
import StaggeredMenu, { StaggeredMenuHandle } from "./StaggeredMenu";
import { useTheme } from "next-themes";
import { toggleThemeWithTransition } from "@/lib/theme-transition";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
	const scrolled = useScroll(10);
	const menuRef = useRef<StaggeredMenuHandle>(null);
	const [isOpen, setIsOpen] = useState(false);
	const { setTheme, resolvedTheme } = useTheme();

	const menuItems = useMemo(() => [
		{ label: "Home", ariaLabel: "Home", link: "/" },
		{ label: "Divisions", ariaLabel: "Divisions", link: "/divisions" },
		{ label: "Projects", ariaLabel: "Projects", link: "/projects" },
		{ label: "Members", ariaLabel: "Members", link: "/members" },
		{ label: "Tech Stack", ariaLabel: "Tech Stack", link: "/tech-stack" },
		{ label: "Achievements", ariaLabel: "Achievements", link: "/achievements" },
	], []);

	const socialItems = useMemo(() => [
		{ label: "Instagram", link: "https://instagram.com/cerc_undip" },
		{ label: "LinkedIn", link: "https://linkedin.com/company/cerc-undip" },
		{ label: "GitHub", link: "https://github.com/cerc-undip" },
	], []);

	const handleToggle = useCallback(() => {
		menuRef.current?.toggle();
	}, []);

	const handleThemeToggle = useCallback(() => {
		toggleThemeWithTransition(resolvedTheme, setTheme);
	}, [resolvedTheme, setTheme]);

	const handleMenuOpen = useCallback(() => setIsOpen(true), []);
	const handleMenuClose = useCallback(() => setIsOpen(false), []);

	const menuColors = useMemo(() => ["#2563eb", "#1d4ed8", "#1e40af"], []);

	return (
		<>
			<header
				className={cn(
					"sticky top-0 z-50 mx-auto w-full container border border-transparent md:rounded-full md:transition-all md:duration-300 md:ease-out px-4 py-2",
					{
						"top-2 md:top-4 max-w-[calc(100%-1.5rem)] md:max-w-6xl rounded-full bg-gradient-to-b from-white/75 to-white/45 dark:from-neutral-900/65 dark:to-neutral-950/45 backdrop-blur-2xl backdrop-saturate-150 border-white/60 dark:border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-1px_1px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-1px_1px_rgba(255,255,255,0.05)]":
							scrolled,
						"border-transparent": isOpen,
					}
				)}
			>
				<nav
					className={cn(
						"flex h-14 w-full items-center justify-between px-4 md:h-12 md:transition-all md:ease-out",
						{
							"md:px-2": scrolled,
						}
					)}
				>
					<Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
						<Image 
							src="https://res.cloudinary.com/dah2v3xbg/image/upload/v1764013541/Logo-CERC-presspadding_r027nm.png"
							alt="CERC Logo"
							width={32}
							height={32}
							className="object-contain"
						/>
						<span className="font-bold tracking-tight hidden sm:block">CERC</span>
					</Link>

					<div className="flex items-center gap-2">
					<Button
						variant="ghost"
						size="icon"
						className="h-10 w-10"
						onClick={handleThemeToggle}
					>
							<Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
							<Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
							<span className="sr-only">Toggle theme</span>
						</Button>

						<Button
							variant="ghost"
							size="icon"
							onClick={handleToggle}
							className="relative h-10 w-10 overflow-hidden z-50"
						>
							<Menu
								className={cn(
									"h-6 w-6 absolute transition-all duration-300 ease-in-out",
									isOpen
										? "rotate-90 opacity-0 scale-50"
										: "rotate-0 opacity-100 scale-100"
								)}
							/>

							<X
								className={cn(
									"h-6 w-6 absolute transition-all duration-300 ease-in-out",
									isOpen
										? "rotate-0 opacity-100 scale-100"
										: "-rotate-90 opacity-0 scale-50"
								)}
							/>
							<span className="sr-only">Toggle Menu</span>
						</Button>
					</div>
				</nav>
			</header>

			<StaggeredMenu
				ref={menuRef}
				headless={true}
				items={menuItems}
				socialItems={socialItems}
				isFixed={true}
				displaySocials={true}
				displayItemNumbering={true}
				colors={menuColors}
				accentColor="#3b82f6"
				onMenuOpen={handleMenuOpen}
				onMenuClose={handleMenuClose}
				className="font-mono"
			/>
		</>
	);
}