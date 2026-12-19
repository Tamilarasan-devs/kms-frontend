import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { fetchProducts } from '../services/api';
import { fallbackProducts } from '../data/fallbackProducts';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';

import hotelImg from '../assets/catalogue/tilting-wet-grinder.jpg';
import snacksImg from '../assets/catalogue/potato-onion-peeler.jpg';
import agroImg from '../assets/catalogue/ss-pulverizer.jpg';
import wetGrinderImg from '../assets/catalogue/conventional-wet-grinder.jpg';
import cuttingImg from '../assets/catalogue/vegetable-cutting-machine.jpg';

const categoryCircles = [
  {
    name: 'Hotel Catering, Food Processing Machineries',
    label: 'Hotel Catering',
    image: hotelImg,
  },
  {
    name: 'Chips & Snacks Machineries',
    label: 'Chips & Snacks',
    image: snacksImg,
  },
  {
    name: 'Agro Food Processing Machineries',
    label: 'Agro Mills',
    image: agroImg,
  },
  {
    name: 'Wet Grinders',
    isSub: true,
    label: 'Wet Grinders',
    image: wetGrinderImg,
  },
  {
    name: 'Cutting & Gravy',
    isSub: true,
    label: 'Veg Cutters',
    image: cuttingImg,
  },
];

function ProductSkeleton() {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#103727]/10 bg-white p-4 animate-pulse">
      <div className="h-24 w-24 shrink-0 rounded-xl bg-gray-200" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-2/3 rounded bg-gray-200" />
        <div className="h-3 w-1/2 rounded bg-gray-200" />
        <div className="h-7 w-24 rounded-full bg-gray-200 mt-2" />
      </div>
    </div>
  );
}

export default function ProductListing({
  previewMode = false,
  searchQuery = '',
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        setLoading(true);
        const list = await fetchProducts();
        if (active) {
          setProducts(list.length > 0 ? list : fallbackProducts);
        }
      } catch {
        if (active) {
          setProducts(fallbackProducts);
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

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const filterMatch =
        !selectedFilter ||
        (selectedFilter.isSub
          ? p.subcategory === selectedFilter.name
          : p.category === selectedFilter.name);

      const searchMatch =
        !q ||
        p.productName?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.modelNumber?.toLowerCase().includes(q) ||
        p.shortDescription?.toLowerCase().includes(q);

      return filterMatch && searchMatch;
    });
  }, [products, selectedFilter, searchQuery]);

  const displayedProducts = useMemo(() => {
    if (previewMode && !selectedFilter && !searchQuery.trim()) {
      return filteredProducts.slice(0, 3);
    }
    return filteredProducts;
  }, [previewMode, selectedFilter, searchQuery, filteredProducts]);

  return (
    <section id="products" className="bg-[#F7F9F8] py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Categories Row */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-lg sm:text-2xl font-bold text-[#103727]">
              Categories
            </h2>
            {selectedFilter ? (
              <button
                type="button"
                onClick={() => setSelectedFilter(null)}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#008FA8] hover:text-[#103727] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            ) : (
              <Link
                to="/catalogue"
                className="text-xs sm:text-sm font-semibold text-[#202C29]/65 hover:text-[#103727]"
              >
                View All
              </Link>
            )}
          </div>

          <div className="flex items-start gap-5 overflow-x-auto pb-2 no-scrollbar">
            {categoryCircles.map((cat) => {
              const isActive = selectedFilter?.name === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() =>
                    setSelectedFilter((prev) =>
                      prev?.name === cat.name ? null : cat
                    )
                  }
                  className="flex shrink-0 flex-col items-center gap-2 cursor-pointer group"
                >
                  <div
                    className={`flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 bg-white p-2.5 shadow-sm transition-all ${
                      isActive
                        ? 'border-[#D4A84B] ring-2 ring-[#D4A84B]/30 scale-105'
                        : 'border-[#103727]/12 group-hover:border-[#D4A84B]/60'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span
                    className={`text-xs sm:text-sm font-medium whitespace-nowrap ${
                      isActive
                        ? 'font-bold text-[#103727]'
                        : 'text-[#202C29]/80'
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Latest Products */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-lg sm:text-2xl font-bold text-[#103727]">
              {previewMode ? 'Latest Products' : 'All Products'}
            </h2>
            {previewMode && (
              <Link
                to="/catalogue"
                className="text-xs sm:text-sm font-semibold text-[#202C29]/65 hover:text-[#103727]"
              >
                View All
              </Link>
            )}
          </div>

          {loading ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {Array.from({ length: 3 }).map((_, idx) => (
                <ProductSkeleton key={idx} />
              ))}
            </div>
          ) : displayedProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#103727]/10 bg-white p-8 text-center text-sm text-[#202C29]/70">
              No matching machinery found.
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {displayedProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
