import Link from "next/link";
import { CompassIcon, Ghost, HomeIcon, Leaf, UserIcon } from "lucide-react";
import { Button } from "../ui/button";
import {
	SignIn,
	SignUp,
	Show,
	SignInButton,
	SignUpButton,
	UserButton,
} from "@clerk/nextjs";
import { Suspense } from "react";
const Logo = () => {
	return (
		<Link href="/" className="flex group gap-1 items-center">
			<div className="size-8 border flex items-center bg-primary rounded-lg justify-center ">
				<Leaf className="size-6 text-primary-foreground" />
			</div>
			<h1 className="text-xl font-bold text-black">
				Build<span className="text-primary">Board</span>
			</h1>
		</Link>
	);
};

export default function Header() {

	return (
		<header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur         supports-backdrop-filter:bg-background/50">
			<div className="wrapper px-12">
				<div className="h-16 flex items-center justify-between">
					<Logo />
					<nav className="flex items-center gap-3">
						<Link
							className="flex items-center gap-1 text-sm px-3 py-2 font-medium text-muted-foreground hover:text-foreground transition-colors hover:underline"
							href="/"
						>
							<HomeIcon className=" size-4" />
							<span>Home</span>
						</Link>
						<Link
							className="flex items-center gap-1 text-sm px-3 py-2 font-medium text-muted-foreground hover:text-foreground transition-colors hover:underline"
							href="/explore"
						>
							<CompassIcon className="size-4" />
							<span>Explore</span>
						</Link>
					</nav>
					<div className="flex items-center gap-3">
						<Suspense fallback={<span>loading.....</span>}>

						
						<Show when="signed-out">
							<SignInButton />
							<SignUpButton>
								<Button className="cursor-pointer">Sign Up</Button>
							</SignUpButton>
						</Show>
						<Show when="signed-in">
							<Button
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
