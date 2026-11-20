import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
            <Link href="/" className="flex items-center gap-1 shrink-0 group">
                {/* Light mode logo */}
                <Image
                    src="/logo2.png"
                    alt="BuildBoard"
                    width={220}
                    height={60}
                    priority
                    className="w-[110px] sm:w-[140px] md:w-[170px] lg:w-[200px] h-auto object-contain shrink-0 dark:hidden"
                />

                {/* Dark mode logo */}
                <Image
                    src="/logo.png"
                    alt="BuildBoard"
                    width={220}
                    height={60}
                    priority
                    className="hidden dark:block w-[110px] sm:w-[140px] md:w-[170px] lg:w-[200px] h-auto object-contain shrink-0"
                />
            </Link>
            );
};
