import { Head } from '@inertiajs/react';
import { ChevronDown, Heart, Search, ShoppingBag, Star } from 'lucide-react';

import { ShopHeader } from '@/components/shop-header';
import { ShopFooter } from '@/components/shop-footer';

const filterGroups = [
    {
        title: 'Category',
        open: true,
        items: [
            'Cleanser (68)',
            'Toner (54)',
            'Serum (132)',
            'Moisturizer (96)',
            'Sunscreen (48)',
        ],
        searchable: false,
    },
    {
        title: 'Brand',
        open: true,
        items: [
            'SKINTIFIC (42)',
            'COSRX (36)',
            'Azarine (32)',
            'Somethinc (28)',
            'Wardah (26)',
        ],
        searchable: true,
    },
    {
        title: 'Skin Concern',
        open: false,
        items: [],
        searchable: false,
    },
    {
        title: 'Skin Type',
        open: false,
        items: [],
        searchable: false,
    },
    {
        title: 'Price Range',
        open: true,
        items: [],
        searchable: false,
    },
    {
        title: 'Rating',
        open: true,
        items: ['5 & Up', '4 & Up', '3 & Up'],
        searchable: false,
    },
    {
        title: 'Availability / Promo',
        open: true,
        items: ['On Sale', 'New Arrivals', 'Best Sellers'],
        searchable: false,
    },
];

const products = [
    {
        badge: 'Best Seller',
        brand: 'COSRX',
        category: 'Cleanser',
        name: 'Salicylic Acid Daily Gentle Cleanser',
        price: 'Rp 119.000',
        oldPrice: '',
        discount: '',
        rating: '4.8',
        reviews: '1.2K',
        visual: 'cleanser',
    },
    {
        badge: 'New',
        brand: 'SKINTIFIC',
        category: 'Toner',
        name: '5X Ceramide Barrier Moisture Toner',
        price: 'Rp 139.000',
        oldPrice: '',
        discount: '',
        rating: '4.9',
        reviews: '856',
        visual: 'blue-toner',
    },
    {
        badge: 'Discount',
        brand: 'SKINTIFIC',
        category: 'Serum',
        name: '10% Niacinamide Brightening Serum',
        price: 'Rp 179.000',
        oldPrice: 'Rp 229.000',
        discount: '22% OFF',
        rating: '4.9',
        reviews: '2.1K',
        visual: 'pink-serum',
    },
    {
        badge: "Editor's Pick",
        brand: 'SKINTIFIC',
        category: 'Moisturizer',
        name: 'MSH Niacinamide Brightening Moisture Gel',
        price: 'Rp 199.000',
        oldPrice: '',
        discount: '',
        rating: '4.8',
        reviews: '1.5K',
        visual: 'pink-jar',
    },
    {
        badge: 'Best Seller',
        brand: 'Azarine',
        category: 'Sunscreen',
        name: 'HydraCica Sunscreen Moisturiser SPF 35 PA+++',
        price: 'Rp 89.000',
        oldPrice: '',
        discount: '',
        rating: '4.8',
        reviews: '1.1K',
        visual: 'sun-tube',
    },
    {
        badge: 'New',
        brand: 'Azarine',
        category: 'Serum',
        name: 'Niacinamide 5% + Moisture Bright Ampoule',
        price: 'Rp 139.000',
        oldPrice: '',
        discount: '',
        rating: '4.9',
        reviews: '873',
        visual: 'dropper',
    },
    {
        badge: 'Discount',
        brand: 'Forbar',
        category: 'Serum',
        name: 'Daily Repair Barrier Serum',
        price: 'Rp 149.000',
        oldPrice: 'Rp 189.000',
        discount: '21% OFF',
        rating: '4.7',
        reviews: '642',
        visual: 'dark-drop',
    },
    {
        badge: 'Best Seller',
        brand: 'Somethinc',
        category: 'Serum',
        name: 'Calm Down Skinpair Serum',
        price: 'Rp 129.000',
        oldPrice: '',
        discount: '',
        rating: '4.8',
        reviews: '986',
        visual: 'green-drop',
    },
    {
        badge: 'New',
        brand: 'SKINTIFIC',
        category: 'Serum',
        name: 'Retinol Skin Renewal Serum',
        price: 'Rp 169.000',
        oldPrice: '',
        discount: '',
        rating: '4.8',
        reviews: '511',
        visual: 'white-drop',
    },
    {
        badge: "Editor's Pick",
        brand: 'Dear Me Beauty',
        category: 'Moisturizer',
        name: 'Acne Spot Calming Gel Cream',
        price: 'Rp 159.000',
        oldPrice: '',
        discount: '',
        rating: '4.7',
        reviews: '734',
        visual: 'grey-jar',
    },
    {
        badge: 'Discount',
        brand: 'SKINTIFIC',
        category: 'Moisturizer',
        name: '5X Ceramide Barrier Repair Gel',
        price: 'Rp 189.000',
        oldPrice: 'Rp 249.000',
        discount: '24% OFF',
        rating: '4.9',
        reviews: '1.8K',
        visual: 'blue-jar',
    },
    {
        badge: 'New',
        brand: 'Sociolla',
        category: 'Mist',
        name: 'Hydrating Dew Face Mist',
        price: 'Rp 99.000',
        oldPrice: '',
        discount: '',
        rating: '4.6',
        reviews: '421',
        visual: 'mist',
    },
];

function FilterPanel() {
    return (
        <aside className="hidden w-full shrink-0 lg:block">
            <div className="flex flex-col gap-3">
                {filterGroups.map((group) => (
                    <section
                        key={group.title}
                        className="rounded-[8px] border border-[#e8e8e8] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(0,0,0,.03)]"
                    >
                        <div className="flex items-center justify-between gap-3 text-[15px] font-bold text-[#222222]">
                            <h2>{group.title}</h2>
                            <ChevronDown
                                className={`size-4 stroke-[1.8] ${group.open ? 'rotate-180' : ''}`}
                            />
                        </div>

                        {group.title === 'Price Range' && (
                            <div className="mt-4">
                                <div className="relative h-2 rounded-full bg-[#f8d5e0]">
                                    <div className="absolute top-0 right-[9%] left-[10%] h-2 rounded-full bg-[#e8558b]" />
                                    <span className="absolute top-1/2 left-[10%] size-4 -translate-y-1/2 rounded-full bg-[#e8558b]" />
                                    <span className="absolute top-1/2 right-[9%] size-4 -translate-y-1/2 rounded-full bg-[#e8558b]" />
                                </div>
                                <div className="mt-3 flex items-center justify-between text-[12px] text-[#888888]">
                                    <span>Rp 25.000</span>
                                    <span>Rp 1.200.000+</span>
                                </div>
                            </div>
                        )}

                        {group.searchable && (
                            <label className="mt-4 flex h-[34px] items-center gap-2 rounded-[5px] border border-[#dedede] px-3 text-[#888888]">
                                <Search className="size-4 stroke-[1.8]" />
                                <input
                                    className="h-full w-full border-0 bg-transparent text-[13px] outline-none placeholder:text-[#999999]"
                                    placeholder="Search brand"
                                    type="search"
                                />
                            </label>
                        )}

                        {group.open && group.title !== 'Price Range' && (
                            <div className="mt-3 flex flex-col gap-2">
                                {group.items.map((item, index) => (
                                    <label
                                        key={item}
                                        className="flex min-h-5 items-center gap-3 text-[13px] leading-[1.25] text-[#555555]"
                                    >
                                        <input
                                            className="size-[14px] rounded border-[#cfcfcf] accent-[#e8558b]"
                                            type="checkbox"
                                        />
                                        {group.title === 'Rating' ? (
                                            <span className="flex items-center gap-2">
                                                <span className="flex text-[#e8558b]">
                                                    {Array.from({
                                                        length: 5,
                                                    }).map((_, starIndex) => (
                                                        <Star
                                                            key={starIndex}
                                                            className={`size-[13px] ${
                                                                starIndex <=
                                                                4 - index
                                                                    ? 'fill-[#e8558b]'
                                                                    : 'fill-white'
                                                            } stroke-[1.6]`}
                                                        />
                                                    ))}
                                                </span>
                                                <span className="text-[#555555]">
                                                    {item}
                                                </span>
                                            </span>
                                        ) : (
                                            item
                                        )}
                                    </label>
                                ))}
                            </div>
                        )}

                        {group.items.length > 4 && (
                            <button className="mt-3 flex items-center gap-2 pl-8 text-[12px] font-semibold text-[#e8558b]">
                                Show More
                                <ChevronDown className="size-3 stroke-[2]" />
                            </button>
                        )}
                    </section>
                ))}
            </div>
        </aside>
    );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
    return (
        <article className="group relative rounded-[12px] border border-[#ededed] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,.06)]">
            <div className="absolute top-4 left-4 z-[2] rounded-[999px] bg-[#e8558b] px-3 py-1 text-[11px] font-bold text-white">
                {product.badge}
            </div>
            <button
                className="absolute top-4 right-4 z-[2] flex size-8 items-center justify-center rounded-full text-[#777777] transition-colors hover:bg-[#fff2f6] hover:text-[#e8558b]"
                aria-label={`Add ${product.name} to wishlist`}
            >
                <Heart className="size-5 stroke-[1.8]" />
            </button>

            <div className="relative mb-4 flex h-[185px] items-end justify-center overflow-hidden rounded-[8px] bg-[linear-gradient(180deg,#fff_0%,#fffafb_100%)]">
                <div
                    className={`product-visual ${product.visual}`}
                    aria-hidden="true"
                />
            </div>

            <div className="min-h-[112px]">
                <p className="text-[13px] font-extrabold tracking-[0.03em] text-[#111111]">
                    {product.brand}
                </p>
                <p className="mt-1 text-[14px] text-[#333333]">
                    {product.category}
                </p>
                <h3 className="mt-1 min-h-[42px] text-[15px] leading-[1.35] font-medium text-[#222222]">
                    {product.name}
                </h3>
                <div className="mt-2 flex items-center gap-1 text-[12px]">
                    <span className="flex text-[#e8558b]">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <Star
                                key={index}
                                className="size-[13px] fill-[#e8558b] stroke-[1.6]"
                            />
                        ))}
                    </span>
                    <span className="text-[#777777]">
                        {product.rating} ({product.reviews})
                    </span>
                </div>
            </div>

            <div className="mt-3 flex min-h-[22px] items-center gap-1">
                <strong className="text-[14px] whitespace-nowrap text-[#111111]">
                    {product.price}
                </strong>
                {product.oldPrice && (
                    <span className="text-[10px] whitespace-nowrap text-[#999999] line-through">
                        {product.oldPrice}
                    </span>
                )}
                {product.discount && (
                    <span className="rounded-[4px] bg-[#e8558b] px-1 py-1 text-[8px] font-bold whitespace-nowrap text-white">
                        {product.discount}
                    </span>
                )}
            </div>

            <button className="mt-4 flex h-[34px] w-full items-center justify-center gap-2 rounded-[5px] border border-[#e8558b] text-[13px] font-bold text-[#e8558b] transition-colors hover:bg-[#fff2f6]">
                <ShoppingBag className="size-4 stroke-[1.8]" />
                Add to Bag
            </button>
        </article>
    );
}

function PromoBanner() {
    return (
        <section className="promo-banner relative my-4 min-h-[110px] overflow-hidden rounded-[8px] bg-[linear-gradient(90deg,#fff5f8_0%,#ffd3e0_58%,#ffc4d7_100%)] px-8 py-6 shadow-[0_1px_2px_rgba(0,0,0,.04)]">
            <div className="relative z-[1] max-w-[620px]">
                <div className="mb-2 inline-flex h-[24px] items-center rounded-[5px] border border-[#e8558b] bg-white/35 px-4 text-[12px] font-bold tracking-[1px] text-[#e8558b] uppercase">
                    Up to 30% Off
                </div>
                <h2 className="promo-title text-[30px] leading-[1.1] font-medium text-[#222222]">
                    Glow With{' '}
                    <span className="text-[#e8558b] italic">Skin Care</span>{' '}
                    Essentials
                </h2>
                <p className="mt-2 text-[14px] text-[#444444]">
                    Nourish, protect, and glow every day with curated skincare
                    favorites.
                </p>
            </div>
            <a
                className="absolute top-1/2 left-[52%] z-[2] inline-flex h-[38px] -translate-y-1/2 items-center gap-3 rounded-[5px] bg-[#e8558b] px-7 text-[13px] font-bold text-white shadow-[0_8px_24px_rgba(232,85,139,.18)] transition-colors hover:bg-[#d9417a]"
                href="#"
            >
                Shop Now
                <ChevronDown className="size-4 -rotate-90 stroke-[2]" />
            </a>
            <div className="banner-products" aria-hidden="true">
                <div className="banner-flower" />
                <div className="banner-bottle bottle-one" />
                <div className="banner-tube" />
                <div className="banner-jar" />
                <div className="banner-lipstick" />
                <div className="banner-compact" />
                <div className="banner-bubble bubble-a" />
                <div className="banner-bubble bubble-b" />
            </div>
        </section>
    );
}

export default function ProductList() {
    return (
        <>
            <Head title="Skin Care Products" />

            <main className="min-h-[100dvh] bg-white text-[#222222] antialiased">
                <ShopHeader />

                <div className="mx-auto max-w-[1920px] px-6 py-5 lg:px-[64px]">
                    <nav
                        className="mb-6 flex items-center gap-4 text-[14px]"
                        aria-label="Breadcrumb"
                    >
                        <a
                            className="text-[#222222] transition-colors hover:text-[#e8558b]"
                            href="#"
                        >
                            Home
                        </a>
                        <span className="text-[#e8558b]">/</span>
                        <span className="font-medium text-[#e8558b]">
                            Skin Care
                        </span>
                    </nav>

                    <div className="grid gap-7 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
                        <FilterPanel />

                        <section>
                            <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <h1 className="page-title text-[40px] leading-[1.1] font-medium tracking-[-0.025em] text-[#222222]">
                                        Skin Care
                                    </h1>
                                    <p className="mt-2 text-[15px] text-[#444444]">
                                        Explore skincare products for every skin
                                        type and concern.
                                    </p>
                                    <p className="mt-3 text-[15px] font-semibold text-[#444444]">
                                        <span className="text-[#e8558b]">
                                            426
                                        </span>{' '}
                                        products
                                    </p>
                                </div>

                                <label className="flex items-center gap-4 text-[14px] font-medium text-[#222222]">
                                    Sort by:
                                    <select className="h-[40px] min-w-[150px] rounded-[6px] border border-[#dedede] bg-white px-4 text-[14px] text-[#222222] transition-colors outline-none focus:border-[#f3b8cb] focus:shadow-[0_0_0_4px_rgba(232,85,139,.12)]">
                                        <option>Popular</option>
                                        <option>Newest</option>
                                        <option>Lowest Price</option>
                                        <option>Highest Rating</option>
                                    </select>
                                </label>
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
                                {products.slice(0, 6).map((product) => (
                                    <ProductCard
                                        key={`${product.brand}-${product.name}`}
                                        product={product}
                                    />
                                ))}
                            </div>

                            <PromoBanner />

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
                                {products.slice(6).map((product) => (
                                    <ProductCard
                                        key={`${product.brand}-${product.name}`}
                                        product={product}
                                    />
                                ))}
                            </div>
                        </section>
                    </div>
                </div>

                <ShopFooter />

                <style>{`
                    .page-title,
                    .promo-title {
                        font-family: Georgia, 'Times New Roman', serif;
                    }

                    .product-visual {
                        position: relative;
                        width: 130px;
                        height: 160px;
                        transform: translateY(2px);
                        filter: drop-shadow(0 18px 18px rgba(100, 35, 56, .12));
                    }

                    .product-visual::before,
                    .product-visual::after {
                        content: '';
                        position: absolute;
                        display: block;
                    }

                    .cleanser::before {
                        left: 32px;
                        top: 8px;
                        width: 72px;
                        height: 142px;
                        clip-path: polygon(6% 0, 94% 0, 82% 100%, 18% 100%);
                        border-radius: 7px 7px 18px 18px;
                        background: linear-gradient(90deg,#f8fbfb 0%,#dfe7ea 26%,#fff 48%,#d3dde0 78%,#f8fbfb 100%);
                    }

                    .cleanser::after {
                        left: 47px;
                        top: 72px;
                        width: 42px;
                        height: 38px;
                        border-radius: 3px;
                        background: linear-gradient(180deg,#f3315f,#cb123f);
                        box-shadow: 0 48px 0 -22px #111;
                    }

                    .blue-toner::before {
                        left: 35px;
                        top: 20px;
                        width: 68px;
                        height: 132px;
                        border-radius: 12px 12px 8px 8px;
                        background: linear-gradient(90deg,#d8eefb,#8fc9e8,#eaf7ff);
                        box-shadow: inset 0 0 0 2px rgba(255,255,255,.45);
                    }

                    .blue-toner::after {
                        left: 44px;
                        top: 59px;
                        width: 50px;
                        height: 50px;
                        border-radius: 5px;
                        border: 1px solid rgba(30,110,150,.25);
                        background: rgba(255,255,255,.62);
                    }

                    .pink-serum::before,
                    .dropper::before,
                    .dark-drop::before,
                    .green-drop::before,
                    .white-drop::before {
                        left: 52px;
                        top: 5px;
                        width: 32px;
                        height: 54px;
                        border-radius: 20px;
                        background: linear-gradient(90deg,#fff,#f4d6df,#fff);
                    }

                    .pink-serum::after,
                    .dropper::after,
                    .dark-drop::after,
                    .green-drop::after,
                    .white-drop::after {
                        left: 39px;
                        top: 48px;
                        width: 58px;
                        height: 108px;
                        border-radius: 9px 9px 13px 13px;
                        border: 2px solid rgba(232,85,139,.34);
                        background: linear-gradient(90deg,rgba(255,255,255,.75),rgba(255,116,150,.7),rgba(255,255,255,.68));
                    }

                    .dropper::after {
                        border-color: rgba(190,160,100,.24);
                        background: linear-gradient(90deg,#fff,#efefef,#fff);
                    }

                    .dark-drop::before { background: linear-gradient(90deg,#222,#f1f1f1,#111); }
                    .dark-drop::after {
                        border-color: rgba(0,0,0,.15);
                        background: linear-gradient(90deg,#f2f2f2,#222,#f5f5f5);
                    }

                    .green-drop::before { background: linear-gradient(90deg,#fff,#2d594c,#fff); }
                    .green-drop::after {
                        border-color: rgba(62,145,119,.22);
                        background: linear-gradient(90deg,#fff,#c7eee4,#fff);
                    }

                    .white-drop::after {
                        border-color: rgba(180,180,180,.2);
                        background: linear-gradient(90deg,#fafafa,#e9e9e9,#fff);
                    }

                    .pink-jar::before,
                    .grey-jar::before,
                    .blue-jar::before {
                        left: 18px;
                        top: 74px;
                        width: 98px;
                        height: 62px;
                        border-radius: 8px 8px 18px 18px;
                        background: linear-gradient(90deg,#ffe4ec,#fff,#ffc2d5);
                        box-shadow: inset 0 0 0 2px rgba(255,255,255,.58);
                    }

                    .pink-jar::after,
                    .grey-jar::after,
                    .blue-jar::after {
                        left: 22px;
                        top: 58px;
                        width: 90px;
                        height: 22px;
                        border-radius: 6px;
                        background: linear-gradient(90deg,#fff,#ffc3d5,#fff);
                    }

                    .grey-jar::before { background: linear-gradient(90deg,#e9ecec,#fff,#c4cccc); }
                    .grey-jar::after { background: linear-gradient(90deg,#161616,#fff,#161616); }
                    .blue-jar::before { background: linear-gradient(90deg,#e1f8ff,#b7e5f2,#fff); }
                    .blue-jar::after { background: linear-gradient(90deg,#0e7f9c,#b4edf8,#0e7f9c); }

                    .sun-tube::before {
                        left: 34px;
                        top: 12px;
                        width: 68px;
                        height: 140px;
                        clip-path: polygon(0 0,100% 0,86% 100%,14% 100%);
                        border-radius: 6px 6px 18px 18px;
                        background: repeating-linear-gradient(115deg,#ffdb35 0,#ffdb35 9px,#3fbde7 9px,#3fbde7 18px,#fff 18px,#fff 27px);
                    }

                    .sun-tube::after {
                        left: 47px;
                        top: 70px;
                        width: 42px;
                        height: 32px;
                        border-radius: 4px;
                        background: rgba(255,255,255,.72);
                        box-shadow: 0 54px 0 -20px #c7c7c7;
                    }

                    .mist::before {
                        left: 43px;
                        top: 8px;
                        width: 50px;
                        height: 30px;
                        border-radius: 8px 8px 3px 3px;
                        background: linear-gradient(90deg,#fff,#d6f4ff,#fff);
                    }

                    .mist::after {
                        left: 33px;
                        top: 36px;
                        width: 70px;
                        height: 122px;
                        border-radius: 12px;
                        background: linear-gradient(90deg,#fff,#bfefff,#fff);
                        box-shadow: inset 0 0 0 2px rgba(115,194,220,.18);
                    }

                    .promo-banner::before {
                        content: '';
                        position: absolute;
                        inset: 0;
                        background: radial-gradient(circle at 36% 18%,rgba(255,255,255,.8),transparent 18%), radial-gradient(circle at 95% 80%,rgba(255,255,255,.55),transparent 20%);
                        pointer-events: none;
                    }

                    .banner-products {
                        position: absolute;
                        inset: 0 0 0 auto;
                        width: 50%;
                    }

                    .banner-flower {
                        position: absolute;
                        right: 430px;
                        bottom: -20px;
                        width: 85px;
                        height: 85px;
                        border-radius: 50%;
                        background: radial-gradient(circle,#ffe7a7 0 12%,#ffbad0 13% 28%,#e8558b 29% 52%,transparent 53%);
                        filter: drop-shadow(0 10px 14px rgba(232,85,139,.18));
                    }

                    .banner-bottle {
                        position: absolute;
                        right: 372px;
                        bottom: 13px;
                        width: 45px;
                        height: 72px;
                        border-radius: 6px 6px 10px 10px;
                        border: 1px solid rgba(232,85,139,.32);
                        background: linear-gradient(90deg,rgba(255,255,255,.8),rgba(255,128,160,.7),rgba(255,255,255,.7));
                    }

                    .banner-bottle::before {
                        content: '';
                        position: absolute;
                        left: 13px;
                        top: -32px;
                        width: 19px;
                        height: 34px;
                        border-radius: 12px;
                        background: linear-gradient(90deg,#fff,#f5d8e0,#fff);
                    }

                    .banner-tube {
                        position: absolute;
                        right: 288px;
                        bottom: 12px;
                        width: 68px;
                        height: 86px;
                        clip-path: polygon(0 0,100% 0,86% 100%,14% 100%);
                        border-radius: 5px 5px 16px 16px;
                        background: linear-gradient(90deg,#fff,#d7f0f5,#fff);
                    }

                    .banner-jar {
                        position: absolute;
                        right: 205px;
                        bottom: 14px;
                        width: 72px;
                        height: 54px;
                        border-radius: 8px 8px 17px 17px;
                        background: linear-gradient(90deg,#d4f2ff,#fff,#cdefff);
                    }

                    .banner-lipstick {
                        position: absolute;
                        right: 132px;
                        bottom: 13px;
                        width: 42px;
                        height: 102px;
                        background: linear-gradient(90deg,#bc6b43,#f5be94,#a75238);
                    }

                    .banner-lipstick::before {
                        content: '';
                        position: absolute;
                        left: 8px;
                        top: -42px;
                        width: 26px;
                        height: 50px;
                        border-radius: 50% 50% 6px 6px;
                        background: linear-gradient(90deg,#c95d6a,#ffb6bc,#b8515d);
                        transform: skewY(-12deg);
                    }

                    .banner-compact {
                        position: absolute;
                        right: 24px;
                        bottom: 10px;
                        width: 112px;
                        height: 82px;
                        border-radius: 50%;
                        border: 9px solid rgba(255,185,139,.75);
                        background: radial-gradient(circle,#e8558b 0 42%,#ffd5ba 43% 65%,rgba(255,214,188,.55) 66%);
                        transform: rotate(10deg);
                    }

                    .banner-bubble {
                        position: absolute;
                        border-radius: 50%;
                        background: radial-gradient(circle at 34% 28%,rgba(255,255,255,.94),rgba(250,145,174,.38) 48%,rgba(255,255,255,.18) 72%);
                    }

                    .bubble-a { right: 445px; top: 24px; width: 42px; height: 42px; }
                    .bubble-b { right: 8px; top: 36px; width: 34px; height: 34px; }

                    @media (max-width: 1535px) {
                        .banner-products { opacity: .78; width: 45%; }
                    }

                    @media (max-width: 1023px) {
                        .banner-products { display: none; }
                        .promo-banner a { position: static; margin-top: 18px; transform: none; }
                    }
                `}</style>
            </main>
        </>
    );
}
