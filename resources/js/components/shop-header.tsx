import { Link } from '@inertiajs/react';
import {
    BadgePercent,
    ChevronDown,
    CircleHelp,
    Flame,
    Gift,
    Grid3X3,
    Mail,
    MapPin,
    MessageCircle,
    Search,
    ShoppingBag,
    Smartphone,
    Sparkles,
    Tag,
    UserRound,
} from 'lucide-react';

import { login, register } from '@/routes';

const platformLinks = ['Sociolla', 'Lilla', 'Beauty Journal', 'SOCO'];

const navItems = [
    { label: 'Categories', icon: Grid3X3, dropdown: true },
    { label: 'Brands', icon: Tag, dropdown: true },
    { label: 'Bestie Deals', icon: BadgePercent },
    { label: 'New Arrivals', icon: Sparkles },
    { label: 'Best Sellers', icon: Flame },
    { label: 'E-Gift Card', icon: Gift },
];

export function ShopHeader() {
    return (
        <header className="border-b border-[#e8e8e8] bg-white">
            <div className="h-[45px] bg-[linear-gradient(90deg,#ffe6ee_0%,#fff_55%,#ffeff4_100%)]">
                <div className="mx-auto flex h-full max-w-[1920px] items-center justify-between px-6 text-[15px] text-[#222222] lg:px-[64px]">
                    <nav
                        className="flex h-full min-w-0 flex-1 items-center overflow-hidden"
                        aria-label="Platform navigation"
                    >
                        {platformLinks.map((item, index) => (
                            <a
                                key={item}
                                href="#"
                                className={`flex h-full shrink-0 items-center px-3 font-medium transition-colors first:pl-0 last:hidden hover:text-[#e8558b] sm:px-5 sm:last:flex ${
                                    index === 0 ? 'text-[#e8558b]' : ''
                                }`}
                            >
                                {item}
                                {index < platformLinks.length - 1 && (
                                    <span
                                        className="ml-4 h-5 w-px bg-[#cfc3c7] sm:ml-7"
                                        aria-hidden="true"
                                    />
                                )}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden h-full items-center gap-8 font-medium md:flex">
                        <a
                            className="flex items-center gap-3 transition-colors hover:text-[#e8558b]"
                            href="#"
                        >
                            <Smartphone className="size-[22px] stroke-[1.8]" />
                            Download App
                        </a>
                        <span
                            className="h-6 w-px bg-[#cfc3c7]"
                            aria-hidden="true"
                        />
                        <a
                            className="flex items-center gap-3 transition-colors hover:text-[#e8558b]"
                            href="#"
                        >
                            <MapPin className="size-[25px] stroke-[1.8]" />
                            Store Locator
                        </a>
                    </div>
                </div>
            </div>

            <div className="hidden h-[50px] border-b border-[#f1f1f1] bg-[linear-gradient(90deg,#fff,#fbfbfb,#fff)] lg:block">
                <div className="mx-auto flex h-full max-w-[1920px] items-center justify-center px-[64px] text-[15px] text-[#222222]">
                    <a
                        className="flex items-center gap-4 px-10 transition-colors hover:text-[#e8558b]"
                        href="mailto:hello@sociolla.com"
                    >
                        <Mail className="size-[24px] stroke-[1.7]" />
                        hello@sociolla.com
                    </a>
                    <span
                        className="h-7 w-px bg-[#d8d8d8]"
                        aria-hidden="true"
                    />
                    <a
                        className="flex items-center gap-4 px-10 transition-colors hover:text-[#e8558b]"
                        href="tel:+628121000000"
                    >
                        <MessageCircle className="size-[25px] stroke-[1.7]" />
                        +62 812-1000-000
                    </a>
                    <span
                        className="h-7 w-px bg-[#d8d8d8]"
                        aria-hidden="true"
                    />
                    <a
                        className="flex items-center gap-4 px-10 transition-colors hover:text-[#e8558b]"
                        href="#"
                    >
                        <CircleHelp className="size-[25px] stroke-[1.7]" />
                        Help Center
                    </a>
                </div>
            </div>

            <div className="border-b border-[#e8e8e8] bg-white">
                <div className="mx-auto grid min-h-[95px] max-w-[1920px] grid-cols-1 items-center gap-5 px-6 py-5 lg:grid-cols-[300px_1fr_350px] lg:px-[64px] lg:py-0">
                    <a
                        className="sociolla-logo relative w-max text-[48px] leading-none tracking-[-0.045em] text-[#222222] lg:text-[58px]"
                        href="/"
                    >
                        careskin
                        <span className="absolute top-[-4px] left-[116px] size-[7px] rounded-full bg-[#e8558b]" />
                    </a>

                    <label className="flex h-[48px] w-full items-center gap-4 rounded-full border border-[#d8d8d8] bg-white px-7 text-[#999999] transition-colors focus-within:border-[#f3b8cb] focus-within:shadow-[0_0_0_4px_rgba(232,85,139,.12)]">
                        <Search className="size-[25px] shrink-0 stroke-[1.8] text-[#222222]" />
                        <input
                            className="h-full w-full border-0 bg-transparent text-[15px] text-[#222222] outline-none placeholder:text-[#999999]"
                            aria-label="Search"
                            placeholder="Search for products, brands, or articles..."
                            type="search"
                        />
                    </label>

                    <div className="flex items-center justify-start gap-8 lg:justify-end">
                        <Link
                            className="flex items-center gap-4 text-[15px] font-medium text-[#222222] transition-colors hover:text-[#e8558b]"
                            href={login().url}
                        >
                            <UserRound className="size-[26px] stroke-[1.7]" />
                            <span>
                                Login <span className="text-[#777777]">/</span>{' '}
                                Register
                            </span>
                        </Link>
                        <span
                            className="hidden h-9 w-px bg-[#d8d8d8] sm:block"
                            aria-hidden="true"
                        />
                        <Link
                            aria-label="Register"
                            className="sr-only"
                            href={register().url}
                        >
                            Register
                        </Link>
                        <a
                            className="relative flex size-11 items-center justify-center rounded-full text-[#222222] transition-colors hover:text-[#e8558b]"
                            href="#"
                        >
                            <ShoppingBag className="size-[31px] stroke-[1.7]" />
                            <span className="absolute -top-1 -right-1 flex size-[27px] items-center justify-center rounded-full bg-[#e8558b] text-[12px] font-semibold text-white shadow-[0_8px_24px_rgba(232,85,139,0.18)]">
                                0
                            </span>
                        </a>
                    </div>
                </div>
            </div>

            <nav className="bg-white" aria-label="Main navigation">
                <div className="mx-auto grid min-h-[72px] max-w-[1920px] grid-cols-2 items-center gap-y-3 px-6 py-4 sm:grid-cols-3 lg:grid-cols-6 lg:px-[64px] lg:py-0">
                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <a
                                key={item.label}
                                className="group flex items-center gap-4 text-[15px] font-medium text-[#222222] transition-colors hover:text-[#e8558b]"
                                href="#"
                            >
                                <Icon className="size-[28px] stroke-[1.8] text-[#e8558b] transition-transform group-hover:-translate-y-0.5" />
                                <span>{item.label}</span>
                                {item.dropdown && (
                                    <ChevronDown className="size-5 stroke-[1.8] text-[#222222] group-hover:text-[#e8558b]" />
                                )}
                            </a>
                        );
                    })}
                </div>
            </nav>

            <style>{`
                .sociolla-logo {
                    font-family: Georgia, 'Times New Roman', serif;
                    font-style: italic;
                    font-weight: 500;
                }

                .sociolla-logo::first-letter {
                    font-style: normal;
                }
            `}</style>
        </header>
    );
}
