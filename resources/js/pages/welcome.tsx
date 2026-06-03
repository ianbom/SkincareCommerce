import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    BadgePercent,
    ChevronLeft,
    ChevronRight,
    Clock,
    Heart,
    ShoppingBag,
    Star,
    Zap,
} from 'lucide-react';

import { ShopHeader } from '@/components/shop-header';
import { ShopFooter } from '@/components/shop-footer';
import { list as productList } from '@/routes/products';

const heroSlides = [
    {
        image: '/img/hero/image.png',
        alt: 'Bestie Deals beauty products promotion',
    },
    {
        image: '/img/hero/image2.png',
        alt: 'Glow Your Way Every Single Day beauty campaign',
    },
    {
        image: '/img/hero/image3.png',
        alt: 'New Arrivals beauty products campaign',
    },
];

const dealCards = [
    {
        badge: 'UP TO 50% OFF',
        title: 'Glow More, Spend Less',
        copy: 'Skincare faves at best prices!',
        visual: 'deal-glow',
        tone: 'pink',
        time: '02 : 45 : 18',
    },
    {
        badge: 'FLASH SALE',
        title: 'Daily Flash Deals',
        copy: 'New deals every day at midnight!',
        visual: 'deal-flash',
        tone: 'peach',
        time: '08 : 45 : 18',
    },
    {
        badge: 'LIMITED TIME',
        title: 'Summer Beauty Picks',
        copy: "Sun-ready essentials you'll love.",
        visual: 'deal-summer',
        tone: 'lilac',
        time: '02 : 45 : 18',
    },
    {
        badge: 'BUNDLE & SAVE',
        title: 'More Beauty, More Savings',
        copy: 'Bundle up your must-haves!',
        visual: 'deal-bundle',
        tone: 'rose',
        time: '02 : 45 : 18',
    },
];

const featuredProducts = [
    {
        brand: 'SKINTIFIC',
        name: '10% Niacinamide Brightening Serum 20ml',
        price: 'Rp 159.000',
        oldPrice: 'Rp 239.000',
        rating: '4.8',
        sold: '12.5K',
        visual: 'mini-serum',
    },
    {
        brand: 'COSRX',
        name: 'Low pH Good Morning Gel Cleanser 150ml',
        price: 'Rp 119.000',
        oldPrice: 'Rp 149.000',
        rating: '4.9',
        sold: '8.7K',
        visual: 'mini-tube',
    },
    {
        brand: 'SOMETHINC',
        name: 'AHA BHA PHA Peeling Solution 30ml',
        price: 'Rp 145.000',
        oldPrice: 'Rp 195.000',
        rating: '4.7',
        sold: '6.3K',
        visual: 'mini-dropper',
    },
    {
        brand: 'ESQA',
        name: 'Satin Lipstick - Mauve Haze',
        price: 'Rp 129.000',
        oldPrice: 'Rp 169.000',
        rating: '4.8',
        sold: '3.2K',
        visual: 'mini-lipstick',
    },
    {
        brand: 'WARDAH',
        name: 'Colorfit Cream Blush - Peach',
        price: 'Rp 89.000',
        oldPrice: 'Rp 119.000',
        rating: '4.7',
        sold: '5.1K',
        visual: 'mini-compact',
    },
    {
        brand: 'ANESSA',
        name: 'Perfect UV Sunscreen Skincare Milk SPF 50+ 60ml',
        price: 'Rp 259.000',
        oldPrice: 'Rp 325.000',
        rating: '4.9',
        sold: '9.8K',
        visual: 'mini-sunscreen',
    },
    {
        brand: 'AVOSKIN',
        name: 'Miraculous Refining Toner 100ml',
        price: 'Rp 139.000',
        oldPrice: 'Rp 189.000',
        rating: '4.8',
        sold: '4.2K',
        visual: 'mini-toner',
    },
    {
        brand: 'CLINIQUE',
        name: 'Moisture Surge 100H Auto-Replenishing Gel 50ml',
        price: 'Rp 299.000',
        oldPrice: 'Rp 399.000',
        rating: '4.8',
        sold: '2.9K',
        visual: 'mini-jar',
    },
];

const worlds = [
    {
        name: 'sociolla',
        copy: 'Your Ultimate Beauty Destination',
        tone: 'world-sociolla',
    },
    {
        name: 'Lilla',
        copy: 'Personalized Beauty Discovery',
        tone: 'world-lilla',
    },
    {
        name: 'Beauty Journal',
        copy: 'Your Daily Beauty Inspiration',
        tone: 'world-journal',
    },
    {
        name: 'SOCO',
        copy: 'Beauty Social Community',
        tone: 'world-soco',
    },
];

const brandTiles = [
    'SKINTIFIC',
    'SOMETHINC',
    'COSRX',
    'avoskin',
    'ESQA',
    'WARDAH',
];

export default function Welcome() {
    const [activeHeroSlide, setActiveHeroSlide] = useState(0);
    const activeSlide = heroSlides[activeHeroSlide];

    const showPreviousHeroSlide = () => {
        setActiveHeroSlide((currentSlide) =>
            currentSlide === 0 ? heroSlides.length - 1 : currentSlide - 1,
        );
    };

    const showNextHeroSlide = () => {
        setActiveHeroSlide((currentSlide) =>
            currentSlide === heroSlides.length - 1 ? 0 : currentSlide + 1,
        );
    };

    return (
        <>
            <Head title="Sociolla Beauty Store" />

            <main className="min-h-[100dvh] bg-white text-[#222222] antialiased">
                <ShopHeader />

                <section className="mx-auto max-w-[1600px] px-6 pt-6 pb-8 lg:px-[64px]">
                    <div className="relative overflow-hidden rounded-[14px] bg-[#fff2f6] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                        <Link
                            href={productList().url}
                            prefetch
                            className="group block focus-visible:ring-4 focus-visible:ring-[#f3b8cb] focus-visible:outline-none"
                            aria-label={`Shop products from ${activeSlide.alt}`}
                        >
                            <img
                                src={activeSlide.image}
                                alt={activeSlide.alt}
                                className="h-[300px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.015] sm:h-[420px] lg:h-[520px]"
                            />
                        </Link>

                        <button
                            type="button"
                            onClick={showPreviousHeroSlide}
                            className="absolute top-1/2 left-4 z-[2] flex size-[46px] -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#e8558b] shadow-[0_4px_12px_rgba(0,0,0,.08)] transition-transform hover:-translate-y-[52%] active:scale-[0.98] sm:size-[54px] lg:left-5"
                            aria-label="Previous hero banner"
                        >
                            <ChevronLeft className="size-7 stroke-[2] sm:size-8" />
                        </button>
                        <button
                            type="button"
                            onClick={showNextHeroSlide}
                            className="absolute top-1/2 right-4 z-[2] flex size-[46px] -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#e8558b] shadow-[0_4px_12px_rgba(0,0,0,.08)] transition-transform hover:-translate-y-[52%] active:scale-[0.98] sm:size-[54px] lg:right-5"
                            aria-label="Next hero banner"
                        >
                            <ChevronRight className="size-7 stroke-[2] sm:size-8" />
                        </button>
                    </div>

                    <div className="mt-3 flex justify-center gap-4">
                        {heroSlides.map((slide, index) => (
                            <button
                                key={slide.image}
                                type="button"
                                onClick={() => setActiveHeroSlide(index)}
                                aria-label={`Show hero banner ${index + 1}`}
                                className={`size-[14px] rounded-full transition-colors ${
                                    index === activeHeroSlide
                                        ? 'bg-[#e8558b]'
                                        : 'bg-[#dddddd] hover:bg-[#f3b8cb]'
                                }`}
                            />
                        ))}
                    </div>
                </section>

                <section className="mx-auto max-w-[1600px] px-6 pt-8 pb-7 lg:px-[64px]">
                    <div className="grid items-start gap-7 lg:grid-cols-[245px_1fr]">
                        <div className="pt-2">
                            <h2 className="section-heading text-[33px] leading-[1.05] font-medium tracking-[-0.025em] text-[#222222]">
                                Bestie{' '}
                                <span className="font-normal text-[#e8558b] italic">
                                    Deals
                                </span>
                                <BadgePercent className="ml-2 inline size-5 -translate-y-1 fill-[#e8558b] text-[#e8558b]" />
                            </h2>
                            <p className="mt-4 max-w-[185px] text-[15px] leading-[1.45] text-[#444444]">
                                Unbeatable beauty steals, just for you!
                            </p>
                            <a
                                className="mt-7 inline-flex h-[42px] items-center gap-4 rounded-[6px] bg-[#e8558b] px-6 text-[13px] font-bold text-white shadow-[0_8px_24px_rgba(232,85,139,0.18)] transition-colors hover:bg-[#d9417a] active:scale-[0.98]"
                                href="#"
                            >
                                View All Deals
                                <ChevronRight className="size-5 stroke-[2.2]" />
                            </a>
                        </div>

                        <div className="relative">
                            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                                {dealCards.map((deal) => (
                                    <article
                                        key={deal.title}
                                        className={`deal-card deal-${deal.tone} relative h-[282px] overflow-hidden rounded-[12px] border border-[#f1f1f1] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-transform hover:-translate-y-0.5`}
                                    >
                                        <div className="relative h-[250px] overflow-hidden p-[22px]">
                                            <div className="absolute top-5 left-5 z-[2] inline-flex h-[24px] items-center gap-1 rounded-full bg-[#e8558b] px-3 text-[12px] font-bold tracking-[0.02em] text-white">
                                                {deal.badge.includes(
                                                    'FLASH',
                                                ) && (
                                                    <Zap className="size-3.5 fill-white" />
                                                )}
                                                {deal.badge}
                                            </div>
                                            <h3 className="section-heading relative z-[2] mt-12 max-w-[155px] text-[26px] leading-[1.05] font-medium tracking-[-0.02em] text-[#222222]">
                                                {deal.title}
                                            </h3>
                                            <p className="relative z-[2] mt-4 max-w-[140px] text-[13px] leading-[1.45] text-[#444444]">
                                                {deal.copy}
                                            </p>
                                            <a
                                                className="relative z-[2] mt-6 inline-flex h-[34px] items-center gap-2 rounded-[4px] bg-[#e8558b] px-4 text-[12px] font-bold text-white transition-colors hover:bg-[#d9417a]"
                                                href="#"
                                            >
                                                Shop Now
                                                <ChevronRight className="size-4" />
                                            </a>
                                            <div
                                                className={`deal-visual ${deal.visual}`}
                                                aria-hidden="true"
                                            />
                                        </div>
                                       
                                    </article>
                                ))}
                            </div>
                            <button
                                className="absolute top-1/2 -right-5 hidden size-[52px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#e8558b] shadow-[0_4px_12px_rgba(0,0,0,.08)] transition-transform hover:-translate-y-[52%] active:scale-[0.98] xl:flex"
                                aria-label="Next deal"
                            >
                                <ChevronRight className="size-7 stroke-[2]" />
                            </button>
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-[1600px] px-6 pt-5 pb-8 lg:px-[64px]">
                    <div className="mb-4 flex items-end justify-between gap-6">
                        <div>
                            <h2 className="section-heading text-[33px] leading-[1.05] font-medium tracking-[-0.025em] text-[#222222]">
                                Featured{' '}
                                <span className="font-normal text-[#e8558b] italic">
                                    Products
                                </span>
                            </h2>
                            <p className="mt-2 text-[13px] text-[#555555]">
                                Handpicked bestsellers just for you.
                            </p>
                        </div>
                        <a
                            className="hidden items-center gap-3 text-[13px] font-semibold text-[#e8558b] transition-colors hover:text-[#d9417a] sm:flex"
                            href="#"
                        >
                            View All Products
                            <ChevronRight className="size-5" />
                        </a>
                    </div>

                    <div className="relative">
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8">
                            {featuredProducts.map((product) => (
                                <article
                                    key={product.brand}
                                    className="product-tile group rounded-[9px] border border-[#f1f1f1] bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
                                >
                                    <div className="relative flex h-[136px] items-center justify-center rounded-[8px] bg-[linear-gradient(180deg,#fff,#fff8fa)]">
                                        <button
                                            className="absolute top-1 right-1 flex size-8 items-center justify-center rounded-full text-[#777777] transition-colors hover:bg-[#fff2f6] hover:text-[#e8558b]"
                                            aria-label={`Save ${product.brand}`}
                                        >
                                            <Heart className="size-5 stroke-[1.7]" />
                                        </button>
                                        <div
                                            className={`mini-product ${product.visual}`}
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div className="mt-2 min-h-[100px]">
                                        <h3 className="text-[12px] font-bold tracking-[0.03em] text-[#222222]">
                                            {product.brand}
                                        </h3>
                                        <p className="mt-1 min-h-[38px] text-[12px] leading-[1.32] text-[#333333]">
                                            {product.name}
                                        </p>
                                        <div className="mt-2 flex items-center gap-1 text-[11px] text-[#777777]">
                                            {[0, 1, 2, 3, 4].map((star) => (
                                                <Star
                                                    key={star}
                                                    className="size-3 fill-[#e8558b] stroke-[#e8558b]"
                                                />
                                            ))}
                                            <span>
                                                ({product.rating}){' '}
                                                {product.sold}
                                            </span>
                                        </div>
                                        <div className="mt-2 flex items-baseline gap-2">
                                            <strong className="text-[14px] font-bold whitespace-nowrap text-[#b12b2f]">
                                                {product.price}
                                            </strong>
                                            <span className="text-[11px] whitespace-nowrap text-[#8a8a8a] line-through">
                                                {product.oldPrice}
                                            </span>
                                        </div>
                                    </div>
                                    <button className="mt-2 flex h-[32px] w-full items-center justify-center gap-2 rounded-[4px] border border-[#e8558b] bg-white text-[12px] font-bold text-[#e8558b] transition-colors hover:bg-[#fff2f6] active:scale-[0.98]">
                                        <ShoppingBag className="size-4 stroke-[1.8]" />
                                        Add to Bag
                                    </button>
                                </article>
                            ))}
                        </div>
                        <button
                            className="absolute top-[42%] -right-5 hidden size-[52px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#e8558b] shadow-[0_4px_12px_rgba(0,0,0,.08)] transition-transform hover:-translate-y-[52%] active:scale-[0.98] xl:flex"
                            aria-label="Next products"
                        >
                            <ChevronRight className="size-7 stroke-[2]" />
                        </button>
                    </div>
                </section>

                <ShopFooter />

                <style>{`
                    .section-heading,
                    .world-logo {
                        font-family: Georgia, 'Times New Roman', serif;
                    }

                    .deal-card::before {
                        content: '';
                        position: absolute;
                        inset: 0;
                        background: radial-gradient(circle at 72% 28%, rgba(255,255,255,.86), transparent 22%), radial-gradient(circle at 95% 75%, rgba(255,255,255,.74), transparent 18%);
                        pointer-events: none;
                    }

                    .deal-pink { background: linear-gradient(135deg,#fff6f8 0%,#ffdce8 100%); }
                    .deal-peach { background: linear-gradient(135deg,#fff7f4 0%,#ffe3d3 100%); }
                    .deal-lilac { background: linear-gradient(135deg,#fff7fb 0%,#eadcf8 100%); }
                    .deal-rose { background: linear-gradient(135deg,#fff2f7 0%,#ffd6e4 100%); }

                    .deal-visual {
                        position: absolute;
                        right: 10px;
                        bottom: 0;
                        width: 185px;
                        height: 205px;
                        z-index: 1;
                    }

                    .deal-glow::before {
                        content: '';
                        position: absolute;
                        right: 72px;
                        bottom: 22px;
                        width: 72px;
                        height: 136px;
                        border-radius: 8px 8px 14px 14px;
                        border: 2px solid rgba(232,85,139,.35);
                        background: linear-gradient(90deg,rgba(255,255,255,.7),rgba(255,134,170,.7),rgba(255,255,255,.6));
                        box-shadow: 64px -18px 0 3px rgba(238,246,246,.9), 0 26px 0 -11px rgba(232,85,139,.16);
                    }

                    .deal-glow::after {
                        content: '';
                        position: absolute;
                        right: 2px;
                        bottom: 2px;
                        width: 95px;
                        height: 95px;
                        border-radius: 50%;
                        background: radial-gradient(circle,#fff7fa 12%,#ffb4cc 58%,#e8558b 100%);
                        box-shadow: -88px -18px 0 -50px rgba(255,255,255,.7), -116px -44px 0 -58px rgba(255,171,200,.7);
                    }

                    .deal-flash::before {
                        content: '';
                        position: absolute;
                        right: 63px;
                        bottom: 38px;
                        width: 102px;
                        height: 102px;
                        border-radius: 50%;
                        border: 10px solid rgba(255,196,157,.72);
                        background: radial-gradient(circle,#d96b53 0 38%,#f6b88e 39% 52%,rgba(255,222,194,.7) 53%);
                        box-shadow: 72px 6px 0 -12px rgba(190,95,64,.62);
                    }

                    .deal-flash::after {
                        content: 'UP TO\\A 40%\\A OFF';
                        white-space: pre;
                        position: absolute;
                        right: 48px;
                        top: 10px;
                        display: grid;
                        place-items: center;
                        width: 58px;
                        height: 58px;
                        border: 2px solid #e8558b;
                        border-radius: 50%;
                        background: rgba(255,255,255,.82);
                        color: #e8558b;
                        text-align: center;
                        font-size: 9px;
                        font-weight: 700;
                        line-height: 1.05;
                    }

                    .deal-summer::before {
                        content: '';
                        position: absolute;
                        right: 72px;
                        bottom: 22px;
                        width: 62px;
                        height: 148px;
                        border-radius: 8px 8px 12px 12px;
                        background: linear-gradient(90deg,#d0a455,#fff0c8,#bf8a35);
                        box-shadow: 72px 0 0 -1px rgba(238,100,126,.78), 96px -12px 0 -13px rgba(223,228,246,.85);
                    }

                    .deal-summer::after {
                        content: 'UP TO\\A 35%\\A OFF';
                        white-space: pre;
                        position: absolute;
                        left: 22px;
                        bottom: 28px;
                        display: grid;
                        place-items: center;
                        width: 62px;
                        height: 62px;
                        border: 2px solid rgba(180,92,190,.55);
                        border-radius: 50%;
                        background: rgba(255,255,255,.78);
                        color: #a64fbd;
                        text-align: center;
                        font-size: 9px;
                        font-weight: 700;
                        line-height: 1.05;
                    }

                    .deal-bundle::before {
                        content: '';
                        position: absolute;
                        right: 30px;
                        bottom: 18px;
                        width: 86px;
                        height: 132px;
                        border-radius: 12px;
                        background: linear-gradient(105deg,#fff,#e8e2dc);
                        box-shadow: 74px 18px 0 -9px rgba(246,169,205,.82), 100px 30px 0 -20px rgba(255,255,255,.72);
                        transform: rotate(13deg);
                    }

                    .deal-bundle::after {
                        content: 'UP TO\\A 50%\\A OFF';
                        white-space: pre;
                        position: absolute;
                        right: 4px;
                        bottom: 64px;
                        display: grid;
                        place-items: center;
                        width: 62px;
                        height: 62px;
                        border: 2px solid #e8558b;
                        border-radius: 50%;
                        background: rgba(255,255,255,.8);
                        color: #e8558b;
                        text-align: center;
                        font-size: 9px;
                        font-weight: 700;
                        line-height: 1.05;
                    }

                    .mini-product {
                        position: relative;
                        width: 92px;
                        height: 118px;
                    }

                    .mini-serum::before { content: ''; position: absolute; left: 32px; top: 2px; width: 26px; height: 40px; border-radius: 18px; background: linear-gradient(90deg,#fff,#ffc3d3,#fff); }
                    .mini-serum::after { content: 'SKINTIFIC\\A 10%'; white-space: pre; position: absolute; left: 24px; bottom: 6px; display: grid; place-items: center; width: 44px; height: 82px; border: 2px solid rgba(232,85,139,.42); border-radius: 7px; background: linear-gradient(90deg,rgba(255,255,255,.72),rgba(255,124,163,.68),rgba(255,255,255,.6)); color: #d9417a; text-align: center; font-size: 8px; font-weight: 700; }
                    .mini-tube::before { content: ''; position: absolute; left: 24px; top: 4px; width: 48px; height: 106px; clip-path: polygon(0 0,100% 0,82% 100%,18% 100%); border-radius: 6px 6px 16px 16px; background: linear-gradient(90deg,#fff,#e8eeee,#fff); box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }
                    .mini-tube::after { content: ''; position: absolute; left: 33px; top: 36px; width: 30px; height: 36px; background: linear-gradient(135deg,#73d5e8,#ffe153); border-radius: 3px; }
                    .mini-dropper::before { content: ''; position: absolute; left: 33px; top: 0; width: 27px; height: 42px; border-radius: 18px; background: linear-gradient(90deg,#fff,#d5eee5,#fff); }
                    .mini-dropper::after { content: 'S'; position: absolute; left: 22px; bottom: 9px; display: grid; place-items: center; width: 50px; height: 72px; border-radius: 7px 7px 12px 12px; background: linear-gradient(90deg,#e7fff4,#8cc8b8,#f5e4ff); color: #111; font-size: 24px; font-weight: 700; }
                    .mini-lipstick::before { content: ''; position: absolute; left: 34px; top: 0; width: 24px; height: 52px; border-radius: 50% 50% 8px 8px; background: linear-gradient(90deg,#d64b62,#ff9aab,#c64258); transform: skewY(-9deg); }
                    .mini-lipstick::after { content: 'ESQA'; position: absolute; left: 24px; bottom: 8px; display: grid; place-items: center; width: 54px; height: 64px; background: linear-gradient(90deg,#f0b5a4,#e48171,#c24d62); color: rgba(255,255,255,.86); font-size: 10px; }
                    .mini-compact::before { content: ''; position: absolute; left: 11px; top: 14px; width: 72px; height: 72px; border-radius: 50%; background: radial-gradient(circle,#e45d70 0 44%,#ffd5bd 45% 60%,rgba(255,190,149,.64) 61%); transform: rotate(18deg); }
                    .mini-compact::after { content: ''; position: absolute; left: 4px; top: 8px; width: 86px; height: 58px; border-radius: 50px 50px 8px 8px; border: 2px solid rgba(255,190,149,.55); background: rgba(255,211,178,.54); transform: rotate(18deg); }
                    .mini-sunscreen::before { content: ''; position: absolute; left: 23px; top: 6px; width: 50px; height: 102px; border-radius: 9px 9px 14px 14px; background: linear-gradient(100deg,#bb8d3d,#fff2c9,#d5aa4d); }
                    .mini-sunscreen::after { content: ''; position: absolute; left: 34px; top: 32px; width: 28px; height: 28px; border-radius: 50%; background: radial-gradient(circle,#5fbec9,#f8ce45 64%,transparent 65%); }
                    .mini-toner::before { content: ''; position: absolute; left: 31px; top: 4px; width: 38px; height: 105px; border-radius: 7px; background: linear-gradient(90deg,#8d3c2f,#d97d66,#6c241d); }
                    .mini-toner::after { content: 'avoskin'; position: absolute; left: 35px; top: 36px; color: rgba(255,255,255,.8); font-size: 8px; transform: rotate(90deg); transform-origin: left top; }
                    .mini-jar::before { content: ''; position: absolute; left: 15px; top: 42px; width: 76px; height: 54px; border-radius: 10px 10px 18px 18px; background: linear-gradient(180deg,#ffe1d8,#f3a995); box-shadow: inset 0 0 0 2px rgba(255,255,255,.5); }
                    .mini-jar::after { content: ''; position: absolute; left: 14px; top: 29px; width: 78px; height: 18px; border-radius: 7px; background: linear-gradient(90deg,#222,#fff,#222); }

                    .world-sociolla { background: linear-gradient(135deg,#fff7f8,#fff1e8); }
                    .world-lilla { background: linear-gradient(135deg,#fff7fb,#efe3f5); }
                    .world-journal { background: linear-gradient(135deg,#fff7f8,#fff0f3); }
                    .world-soco { background: linear-gradient(135deg,#fbffff,#eef8f8); }
                    .world-sociolla .world-logo { font-style: italic; }
                    .world-lilla .world-logo { color: #8e5aa6; font-size: 34px; }
                    .world-card:nth-child(4) a { background: #4aa2a0; box-shadow: 0 8px 24px rgba(74,162,160,.18); }

                    .brand-tile:nth-child(4) { color: #777; letter-spacing: .08em; text-transform: lowercase; }
                    .brand-tile:nth-child(5) { color: #777; letter-spacing: .04em; }
                    .brand-tile:nth-child(6) { color: #777; letter-spacing: .14em; }

                `}</style>
            </main>
        </>
    );
}
