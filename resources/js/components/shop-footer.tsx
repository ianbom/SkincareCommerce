import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import {
    Facebook,
    Headphones,
    Instagram,
    Mail,
    MapPin,
    MessageCircle,
    Music2,
    Youtube,
} from 'lucide-react';

import { list as productList } from '@/routes/products';

const footerColumns = [
    {
        title: 'Customer Service',
        links: [
            'Help Center',
            'Contact Us',
            'Shipping Information',
            'Return & Refund Policy',
            'Track Order',
        ],
    },
    {
        title: 'Company',
        links: [
            'About Us',
            'Beauty Journal',
            'Careers',
            'Store Locator',
            'Affiliate Program',
        ],
    },
    {
        title: 'Shop by Category',
        links: [
            'Skin Care',
            'Makeup',
            'Hair Care',
            'Body Care',
            'Fragrance',
            'Best Sellers',
        ],
    },
];

const contactLinks = [
    { label: 'Email', icon: Mail },
    { label: 'WhatsApp', icon: MessageCircle },
    { label: 'Help Center', icon: Headphones },
    { label: 'Store Location', icon: MapPin },
];

const socialLinks = [
    { label: 'Instagram', icon: Instagram },
    { label: 'TikTok', icon: Music2 },
    { label: 'YouTube', icon: Youtube },
    { label: 'Facebook', icon: Facebook },
];

export function ShopFooter() {
    return (
        <footer className="border-t border-[#e8e8e8] bg-white text-[#222222]">
            <div className="mx-auto grid max-w-[1600px] gap-8 px-6 py-9 lg:grid-cols-[1.2fr_.9fr_.85fr_1fr_.9fr] lg:gap-0 lg:px-[64px] lg:py-12">
                <section className="lg:pr-10">
                    <Link className="footer-brand block w-max" href="/">
                        <span className="footer-leaf" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                        </span>
                        <span className="footer-brand-main">Beauty</span>
                        <span className="footer-brand-sub">
                            Marketplace
                            <span className="footer-flower" aria-hidden="true">
                                <i />
                                <i />
                                <i />
                                <i />
                            </span>
                        </span>
                    </Link>
                    <div
                        className="mt-5 flex w-[220px] max-w-full items-center gap-3 text-[#f27b9d]"
                        aria-hidden="true"
                    >
                        <span className="h-px flex-1 bg-[#f3b8cb]" />
                        <span className="size-1.5 rounded-full bg-[#e8558b]" />
                        <span className="h-px flex-1 bg-[#f3b8cb]" />
                    </div>
                    <p className="mt-5 max-w-[260px] text-[15px] leading-[1.6] text-[#555555]">
                        Your trusted beauty destination for skincare, makeup,
                        body care, and authentic beauty products.
                    </p>
                </section>

                {footerColumns.map((column) => (
                    <section
                        key={column.title}
                        className="border-[#e8e8e8] lg:border-l lg:px-9"
                    >
                        <FooterHeading>{column.title}</FooterHeading>
                        <nav className="mt-5 flex flex-col gap-3.5 text-[15px]">
                            {column.links.map((link) =>
                                link === 'Skin Care' ? (
                                    <Link
                                        key={link}
                                        className="footer-link"
                                        href={productList().url}
                                    >
                                        {link}
                                    </Link>
                                ) : (
                                    <a
                                        key={link}
                                        className="footer-link"
                                        href="#"
                                    >
                                        {link}
                                    </a>
                                ),
                            )}
                        </nav>
                    </section>
                ))}

                <section className="border-[#e8e8e8] lg:border-l lg:pl-9">
                    <FooterHeading>Contact & Social</FooterHeading>
                    <div className="mt-5">
                        {contactLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <a
                                    key={item.label}
                                    className="group flex min-h-[44px] items-center gap-3 border-b border-dashed border-[#eadde1] text-[15px] text-[#444444] transition-colors hover:text-[#e8558b]"
                                    href="#"
                                >
                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#f6ccd8] bg-[#fff2f6] text-[#bd5a6e] transition-colors group-hover:bg-[#fce8ee]">
                                        <Icon className="size-5 stroke-[1.8]" />
                                    </span>
                                    {item.label}
                                </a>
                            );
                        })}
                    </div>

                    <div className="mt-4 flex gap-3 border-t border-[#e4d8dc] pt-4">
                        {socialLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <a
                                    key={item.label}
                                    aria-label={item.label}
                                    className="flex size-9 items-center justify-center rounded-full border border-[#f6ccd8] bg-[#fff2f6] text-[#bd5a6e] transition-colors hover:bg-[#fce8ee] hover:text-[#e8558b]"
                                    href="#"
                                >
                                    <Icon className="size-5 stroke-[1.9]" />
                                </a>
                            );
                        })}
                    </div>
                </section>
            </div>

            <div className="border-t border-[#e8e8e8]">
                <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-6 py-5 text-[14px] text-[#666666] lg:flex-row lg:items-center lg:justify-between lg:px-[64px]">
                    <p>© 2026 Beauty Marketplace. All rights reserved.</p>
                    <nav className="flex flex-wrap gap-4 lg:gap-9">
                        <a className="footer-link" href="#">
                            Privacy Policy
                        </a>
                        <span className="hidden text-[#bdbdbd] sm:inline">
                            |
                        </span>
                        <a className="footer-link" href="#">
                            Terms & Conditions
                        </a>
                        <span className="hidden text-[#bdbdbd] sm:inline">
                            |
                        </span>
                        <a className="footer-link" href="#">
                            Cookie Policy
                        </a>
                    </nav>
                </div>
            </div>

            <style>{`
                .footer-brand {
                    position: relative;
                    font-family: Georgia, 'Times New Roman', serif;
                    color: #222;
                }

                .footer-brand-main {
                    display: block;
                    font-size: 58px;
                    line-height: .9;
                    letter-spacing: -0.045em;
                }

                .footer-brand-sub {
                    position: relative;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    margin-top: 8px;
                    padding-left: 5px;
                    color: #f27b9d;
                    font-size: 21px;
                    letter-spacing: .22em;
                }

                .footer-leaf {
                    position: absolute;
                    left: 108px;
                    top: -21px;
                    width: 42px;
                    height: 50px;
                    rotate: -18deg;
                }

                .footer-leaf i {
                    position: absolute;
                    display: block;
                    width: 26px;
                    height: 12px;
                    border: 1px solid #f8b8c7;
                    border-left: 0;
                    border-radius: 100% 8px 100% 8px;
                    transform-origin: left center;
                }

                .footer-leaf i:nth-child(1) { left: 10px; top: 5px; rotate: -38deg; }
                .footer-leaf i:nth-child(2) { left: 10px; top: 18px; rotate: 0deg; }
                .footer-leaf i:nth-child(3) { left: 10px; top: 31px; rotate: 35deg; }

                .footer-flower {
                    position: relative;
                    display: inline-block;
                    width: 16px;
                    height: 16px;
                }

                .footer-flower i {
                    position: absolute;
                    left: 6px;
                    top: 0;
                    width: 5px;
                    height: 16px;
                    border-radius: 999px;
                    background: #f27b9d;
                }

                .footer-flower i:nth-child(2) { rotate: 45deg; }
                .footer-flower i:nth-child(3) { rotate: 90deg; }
                .footer-flower i:nth-child(4) { rotate: 135deg; }

                .footer-link {
                    color: #444;
                    transition: color .18s ease;
                }

                .footer-link:hover {
                    color: #e8558b;
                }

                .footer-heading {
                    font-family: Georgia, 'Times New Roman', serif;
                }

                .footer-heading::after {
                    content: '';
                    display: block;
                    width: 28px;
                    height: 2px;
                    margin-top: 12px;
                    background: #f27b9d;
                }

                @media (max-width: 640px) {
                    .footer-brand-main { font-size: 52px; }
                    .footer-brand-sub { font-size: 18px; }
                    .footer-leaf { left: 96px; }
                }
            `}</style>
        </footer>
    );
}

function FooterHeading({ children }: { children: ReactNode }) {
    return (
        <h2 className="footer-heading text-[20px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#222222]">
            {children}
        </h2>
    );
}
