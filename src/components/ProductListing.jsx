import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, RotateCcw } from 'lucide-react';
import { fetchProducts } from '../services/api';
import { fallbackProducts } from '../data/fallbackProducts';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';

import hotelImg from '../assets/catalogue/tilting-wet-grinder.jpg';
import snacksImg from '../assets/catalogue/potato-onion-peeler.jpg';
import agroImg from '../assets/catalogue/ss-pulverizer.jpg';
import wetGrinderImg from '../assets/catalogue/conventional-wet-grinder.jpg';
import cuttingImg from '../assets/catalogue/vegetable-cutting-machine.jpg';
import oilDryerImg from '../assets/catalogue/oil-dryer.jpg';
import doubleStageImg from '../assets/catalogue/double-stage-pulverizer.jpg';

const categoryBoxes = [
  {
    name: 'Hotel Catering, Food Processing Machineries',
    shortLabel: 'Hotel & Catering Machinery',
    image: hotelImg,
  },
  {
    name: 'Chips & Snacks Machineries',
    shortLabel: 'Chips & Snacks Machinery',
    image: snacksImg,
  },
  {
    name: 'Agro Food Processing Machineries',
    shortLabel: 'Agro Food Processing',
    image: agroImg,
  },
];

const subcategoryBoxes = [
  {
    name: 'Wet Grinders',
    category: 'Hotel Catering, Food Processing Machineries',
    image: wetGrinderImg,
  },
  {
    name: 'Cutting & Gravy',
    category: 'Hotel Catering, Food Processing Machineries',
    image: cuttingImg,
  },
  {
    name: 'Peelers & Dryers',
    category: 'Chips & Snacks Machineries',
    image: oilDryerImg,
  },
  {
    name: 'Pulverizers',
    category: 'Agro Food Processing Machineries',
    image: doubleStageImg,
  },
];

function ProductSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#D4A84B]/20 bg-white shadow-xs animate-pulse">
      <div className="h-52 sm:h-56 w-full bg-gray-200" />
      <div className="p-5 space-y-3">
        <div className="mx-auto h-6 w-3/4 rounded-full bg-gray-200" />
        <div className="mx-auto h-4 w-1/2 rounded bg-gray-200" />
        <div className="space-y-2 pt-1">
          <div className="h-3.5 w-full rounded bg-gray-200" />
          <div className="h-3.5 w-5/6 rounded bg-gray-200" />
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-4">
          <div className="h-9 rounded-xl bg-gray-200" />
          <div className="h-9 rounded-xl bg-gray-200" />
        </div>
      </div>
    </div>
  );
}

export default function ProductListing({ previewMode = false }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedSubcategory, setSelectedSubcategory] = useState('ALL');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        setLoading(true);
        const list = await fetchProducts();
        if (active) {
          if (list.length > 0) {
            setProducts(list);
            setUsingFallback(false);
          } else {
            setProducts(fallbackProducts);
            setUsingFallback(true);
          }
        }
      } catch {
        if (active) {
          setProducts(fallbackProducts);
          setUsingFallback(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  const visibleSubcategories = useMemo(() => {
    if (selectedCategory === 'ALL') return subcategoryBoxes;
    return subcategoryBoxes.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const catMatch =
        selectedCategory === 'ALL' || p.category === selectedCategory;
      const subMatch =
        selectedSubcategory === 'ALL' || p.subcategory === selectedSubcategory;
      return catMatch && subMatch;
    });
  }, [products, selectedCategory, selectedSubcategory]);

  const handleCategorySelect = (catName) => {
    setSelectedCategory((prev) => (prev === catName ? 'ALL' : catName));
    setSelectedSubcategory('ALL');
  };

  const handleSubcategorySelect = (subName) => {
    setSelectedSubcategory((prev) => (prev === subName ? 'ALL' : subName));
  };

  const resetFilters = () => {
    setSelectedCategory('ALL');
    setSelectedSubcategory('ALL');
  };

  const displayedProducts = useMemo(() => {
    if (previewMode) {
      return products.slice(0, 3);
    }
    return filteredProducts;
  }, [previewMode, products, filteredProducts]);

  return (
    <section id="products" className="bg-[#F7F9F8] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* KMS E-Catalogue Header */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#008FA8]/30 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#008FA8] shadow-2xs">
            <BookOpen className="h-3.5 w-3.5" />
            {previewMode ? 'Featured Machinery' : 'Product Catalogue'}
          </div>
          <h2 className="mt-3 font-heading text-2xl sm:text-4xl font-bold tracking-tight text-[#123D2B]">
            {previewMode ? 'KMS Industries E-Catalogue' : 'Explore Our Product Catalogue'}
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#D4A84B] to-[#008FA8]" />
          <p className="mt-4 max-w-2xl text-base text-[#202C29]/80">
            {previewMode
              ? 'Featured food processing and commercial kitchen machinery. Click View More to explore our complete catalogue.'
              : 'Browse by machinery category, subcategory, or explore all industrial and commercial kitchen equipment below.'}
          </p>
        </div>

        {/* Categories & Subcategories only on full Catalogue page */}
        {!previewMode && (
          <>
            {/* Categories – Image Box */}
            <div className="mt-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#123D2B]">
                  Categories
                </h3>
                {(selectedCategory !== 'ALL' || selectedSubcategory !== 'ALL') && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008FA8] hover:text-[#123D2B] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Show All Products
                  </button>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {categoryBoxes.map((cat) => {
                  const active = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => handleCategorySelect(cat.name)}
                      className={`flex items-center gap-4 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#123D2B] bg-[#123D2B] text-white shadow-md'
                          : 'border-[#D4A84B]/35 bg-white text-[#123D2B] hover:border-[#008FA8]/60 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#F7F9F8] p-1.5 border border-[#D4A84B]/30">
                        <img
                          src={cat.image}
                          alt={cat.shortLabel}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div>
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-wider ${
                            active ? 'text-[#D4A84B]' : 'text-[#008FA8]'
                          }`}
                        >
                          Category
                        </span>
                        <span className="font-heading text-sm sm:text-base font-bold leading-snug">
                          {cat.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subcategories – Image Box */}
            <div className="mt-8">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#123D2B] mb-4">
                Subcategories
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {visibleSubcategories.map((sub) => {
                  const active = selectedSubcategory === sub.name;
                  return (
                    <button
                      key={sub.name}
                      type="button"
                      onClick={() => handleSubcategorySelect(sub.name)}
                      className={`flex flex-col items-center rounded-xl border p-3 text-center transition-all cursor-pointer ${
                        active
                          ? 'border-[#008FA8] bg-[#008FA8] text-white shadow-sm'
                          : 'border-[#D4A84B]/30 bg-white text-[#202C29] hover:border-[#008FA8]/50'
                      }`}
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#F7F9F8] p-1 border border-[#D4A84B]/25">
                        <img
                          src={sub.image}
                          alt={sub.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <span className="mt-2 font-heading text-xs sm:text-sm font-semibold">
                        {sub.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Catalogue Banner Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#123D2B] via-[#176343] to-[#123D2B] px-5 py-3 text-white shadow-sm border-b-2 border-[#D4A84B]">
          <span className="font-heading text-sm sm:text-base font-bold tracking-wide text-[#D4A84B]">
            {previewMode
              ? 'Featured Machinery'
              : selectedCategory === 'ALL'
                ? 'All Food Processing & Kitchen Machineries'
                : selectedCategory}
          </span>
          {!loading && (
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              {displayedProducts.length}{' '}
              {displayedProducts.length === 1 ? 'Product' : 'Products'}
              {usingFallback ? ' • E-Catalogue Showcase' : ''}
            </span>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div
            className={`mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
              previewMode ? 'lg:grid-cols-3' : 'md:grid-cols-3 lg:grid-cols-4'
            }`}
          >
            {Array.from({ length: previewMode ? 3 : 4 }).map((_, idx) => (
              <ProductSkeleton key={idx} />
            ))}
          </div>
        )}

        {/* Product Grid */}
        {!loading && (
          <div
            className={`mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
              previewMode ? 'lg:grid-cols-3' : 'md:grid-cols-3 lg:grid-cols-4'
            }`}
          >
            {displayedProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>
        )}

        {/* View More Button on Home Page */}
        {previewMode && !loading && products.length > 0 && (
          <div className="mt-10 flex justify-center">
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#123D2B] to-[#176343] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl border border-[#D4A84B]/60"
            >
              View More Products
              <ArrowRight className="h-4 w-4 text-[#D4A84B]" />
            </Link>
          </div>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
