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
            <div className="min-h-10 bg-[linear-gradient(90deg,#ffe6ee_0%,#fff_55%,#ffeff4_100%)] sm:h-[45px]">
                <div className="mx-auto flex h-full max-w-[1920px] items-center justify-between px-4 text-[13px] text-[#222222] sm:px-6 sm:text-[15px] lg:px-[64px]">
                    <nav
                        className="flex h-full min-w-0 flex-1 items-center overflow-hidden py-2 sm:py-0"
                        aria-label="Platform navigation"
                    >
                        {platformLinks.map((item, index) => (
                            <a
                                key={item}
                                href="#"
                                className={`flex h-full shrink-0 items-center px-2 font-medium whitespace-nowrap transition-colors first:pl-0 last:hidden hover:text-[#e8558b] sm:px-5 sm:last:flex ${
                                    index === 0 ? 'text-[#e8558b]' : ''
                                }`}
                            >
                                {item}
                                {index < platformLinks.length - 1 && (
                                    <span
                                        className="ml-3 h-4 w-px bg-[#cfc3c7] sm:ml-7 sm:h-5"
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
                <div className="mx-auto grid min-h-[95px] max-w-[1920px] grid-cols-1 items-center gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-5 lg:grid-cols-[300px_1fr_350px] lg:px-[64px] lg:py-0">
                    <a
                        className="sociolla-logo relative w-max max-w-full text-[38px] leading-none tracking-[-0.045em] text-[#222222] sm:text-[48px] lg:text-[58px]"
                        href="/"
                    >
                        careskin
                        <span className="absolute top-[-3px] left-[111px] size-[6px] rounded-full bg-[#e8558b] sm:top-[-4px] sm:left-[140px] sm:size-[7px] lg:left-[168px]" />
                    </a>

                    <label className="flex h-[44px] w-full min-w-0 items-center gap-3 rounded-full border border-[#d8d8d8] bg-white px-5 text-[#999999] transition-colors focus-within:border-[#f3b8cb] focus-within:shadow-[0_0_0_4px_rgba(232,85,139,.12)] sm:h-[48px] sm:gap-4 sm:px-7">
                        <Search className="size-[22px] shrink-0 stroke-[1.8] text-[#222222] sm:size-[25px]" />
                        <input
                            className="h-full min-w-0 flex-1 border-0 bg-transparent text-[14px] text-[#222222] outline-none placeholder:text-[#999999] sm:text-[15px]"
                            aria-label="Search"
                            placeholder="Search for products, brands, or articles..."
                            type="search"
                        />
                    </label>

                    <div className="flex items-center justify-between gap-4 sm:justify-start sm:gap-8 lg:justify-end">
                        <Link
                            className="flex min-w-0 items-center gap-3 text-[14px] font-medium text-[#222222] transition-colors hover:text-[#e8558b] sm:gap-4 sm:text-[15px]"
                            href={login().url}
                        >
                            <UserRound className="size-[25px] shrink-0 stroke-[1.7] sm:size-[26px]" />
                            <span className="truncate whitespace-nowrap">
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
                            className="relative flex size-10 shrink-0 items-center justify-center rounded-full text-[#222222] transition-colors hover:text-[#e8558b] sm:size-11"
                            href="#"
                        >
                            <ShoppingBag className="size-[29px] stroke-[1.7] sm:size-[31px]" />
                            <span className="absolute -top-1 -right-1 flex size-[25px] items-center justify-center rounded-full bg-[#e8558b] text-[11px] font-semibold text-white shadow-[0_8px_24px_rgba(232,85,139,0.18)] sm:size-[27px] sm:text-[12px]">
                                0
                            </span>
                        </a>
                    </div>
                </div>
            </div>

            <nav className="bg-white" aria-label="Main navigation">
                <div className="mx-auto grid max-w-[1920px] grid-cols-2 items-center gap-x-3 gap-y-2 px-4 py-3 sm:grid-cols-3 sm:gap-y-3 sm:px-6 sm:py-4 lg:min-h-[72px] lg:grid-cols-6 lg:px-[64px] lg:py-0">
                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <a
                                key={item.label}
                                className="group flex h-10 min-w-0 items-center gap-2.5 text-[13px] font-medium text-[#222222] transition-colors hover:text-[#e8558b] sm:gap-4 sm:text-[15px]"
                                href="#"
                            >
                                <Icon className="size-[24px] shrink-0 stroke-[1.8] text-[#e8558b] transition-transform group-hover:-translate-y-0.5 sm:size-[28px]" />
                                <span className="min-w-0 truncate">
                                    {item.label}
                                </span>
                                {item.dropdown && (
                                    <ChevronDown className="size-4 shrink-0 stroke-[1.8] text-[#222222] group-hover:text-[#e8558b] sm:size-5" />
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
