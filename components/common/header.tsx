import Link from "next/link";
import { CompassIcon, Ghost, HomeIcon, Leaf, UserIcon } from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image"
import { ToggleTheme } from "../lightswind/toggle-theme";
import {
	SignIn,
	SignUp,
	Show,
	SignInButton,
	SignUpButton,
	UserButton,
} from "@clerk/nextjs";
import { Suspense } from "react";
import ThemeToggle from "./theme-toggle";
// const Logo = () => {
// 	return (
// 		<Link href="/" className="flex group gap-1 items-center">
// 			<div className="size-8 border flex items-center bg-primary rounded-lg justify-center ">
// 				<Leaf className="size-6 text-primary-foreground" />
// 			</div>
// 			<h1 className="text-xl font-bold text-black">
// 				Build<span className="text-primary">Board</span>
// 			</h1>
// 		</Link>
// 	);
// };

// const Logo = () => {
// 	return (
// 		<Link href="/" className="flex group gap-1 items-center">
// 			<div>
// 				<Image src="/logo2.png" alt="Logo" width={220} height={60}/>
// 			</div>
// 		</Link>
// 	);
// };


const Logo = () => {
    return (
        <Link href="/" className="flex items-center gap-1 shrink-0">
            <Image
                src="/logo2.png"
                alt="Logo"
                width={220}
                height={60}
                priority
                className="w-[100px] sm:w-[150px] md:w-[190px] lg:w-[220px] h-auto object-contain shrink-0"
            />
        </Link>
    );
};


export default function Header() {

	return (
		<header className="sticky top-0 z-50 border-b outline-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/50">
			<div className="wrapper px-0 min-[400px]:px-5 ">
				<div className="h-13 flex items-center justify-between">
					<Logo />
					<nav className="flex items-center gap-0 sm:gap-3">
						<Link
							className="flex flex-col sm:flex-row  items-center gap-1 text-sm px-3 py-2 font-medium text-muted-foreground hover:text-foreground transition-colors hover:underline"
							href="/"
						>
							<HomeIcon className=" size-3 min-[400px]:size-4" />
							<span className="hidden sm:inline min-[400px]:text-sm">Home</span>
						</Link>
						<Link
							className="flex flex-col sm:flex-row items-center gap-1 text-sm px-3 py-2 font-medium text-muted-foreground hover:text-foreground transition-colors hover:underline"
							href="/explore"
						>
							<CompassIcon className="size-3 min-[400px]:size-4" />
							<span className="hidden sm:inline min-[400px]:text-sm">Explore</span>
						</Link>
					</nav>
					<div className="flex items-center gap-3">
						<Suspense fallback={<span>loading.....</span>}>

							<ToggleTheme duration={600}
    						animationType="circle-spread"/>
						<Show when="signed-out">
							<SignInButton >
								<Button variant="destructive" className="cursor-pointer">Sign In</Button>
							</SignInButton>
							<SignUpButton>
								<Button className="cursor-pointer">Sign Up</Button>
							</SignUpButton>
						</Show>
						{/* <ThemeToggle /> */}
						<Show when="signed-in">
							<Button 
								className="hidden sm:flex"
								nativeButton={false}
								render={<Link href="/submit"></Link>}
							>
								Submit Project
							</Button>
							<UserButton />
						</Show>
						</Suspense>
					</div>
				</div>
			</div>
		</header>
	);
}
