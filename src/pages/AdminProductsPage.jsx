import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  LogOut,
  X,
  CheckCircle2,
  AlertCircle,
  PackageOpen,
  Image as ImageIcon,
  Save,
} from 'lucide-react';
import Logo from '../components/Logo';
import {
  deleteProduct,
  fetchProducts,
  logoutAdmin,
  updateProduct,
  verifyAdmin,
} from '../services/api';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export default function AdminProductsPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [authChecking, setAuthChecking] = useState(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Edit modal state
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [editImageFile, setEditImageFile] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState('');
  const [editError, setEditError] = useState('');
  const [saving, setSaving] = useState(false);

  // Delete modal state
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    verifyAdmin()
      .then(() => {
        if (active) {
          setAuthChecking(false);
          loadProducts();
        }
      })
      .catch(() => {
        if (active) navigate('/admin/login', { replace: true });
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  useEffect(() => {
    return () => {
      if (editImagePreview && editImagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(editImagePreview);
      }
    };
  }, [editImagePreview]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const list = await fetchProducts();
      setProducts(list);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setEditError('');
    setEditImageFile(null);
    setEditImagePreview(product.image?.url || '');
    setEditForm({
      productName: product.productName || '',
      category: product.category || '',
      modelNumber: product.modelNumber || '',
      shortDescription: product.shortDescription || '',
      availableModels: product.availableModels || '',
      industriesUsedIn: product.industriesUsedIn || '',
      features:
        product.features?.length > 0 ? [...product.features] : [''],
      specifications:
        product.specifications?.length > 0
          ? product.specifications.map((s) => ({ key: s.key, value: s.value }))
          : [{ key: '', value: '' }],
    });
  };

  const closeEditModal = () => {
    if (saving) return;
    if (editImagePreview && editImagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(editImagePreview);
    }
    setEditingProduct(null);
    setEditForm(null);
    setEditImageFile(null);
    setEditImagePreview('');
    setEditError('');
  };

  const handleEditImageChange = (file) => {
    if (!file) return;
    setEditError('');

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setEditError('Invalid format. Only JPG, JPEG, PNG, and WebP are allowed.');
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setEditError('Image size must not exceed 5MB.');
      return;
    }
    if (editImagePreview && editImagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(editImagePreview);
    }
    setEditImageFile(file);
    setEditImagePreview(URL.createObjectURL(file));
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (saving || !editingProduct || !editForm) return;

    setEditError('');
    if (
      !editForm.productName.trim() ||
      !editForm.category.trim() ||
      !editForm.shortDescription.trim()
    ) {
      setEditError('Product Name, Category, and Short Description are required.');
      return;
    }

    const cleanFeatures = editForm.features.map((f) => f.trim()).filter(Boolean);
    const cleanSpecs = editForm.specifications
      .map((s) => ({ key: s.key.trim(), value: s.value.trim() }))
      .filter((s) => s.key && s.value);

    const payload = new FormData();
    payload.append('productName', editForm.productName.trim());
    payload.append('category', editForm.category.trim());
    payload.append('modelNumber', editForm.modelNumber.trim());
    payload.append('shortDescription', editForm.shortDescription.trim());
    payload.append('availableModels', editForm.availableModels.trim());
    payload.append('industriesUsedIn', editForm.industriesUsedIn.trim());
    payload.append('features', JSON.stringify(cleanFeatures));
    payload.append('specifications', JSON.stringify(cleanSpecs));
    if (editImageFile) {
      payload.append('image', editImageFile);
    }

    try {
      setSaving(true);
      const { product: updated } = await updateProduct(
        editingProduct._id,
        payload
      );
      setProducts((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      );
      setSuccessMessage(`"${updated.productName}" updated successfully.`);
      setSaving(false);
      setEditingProduct(null);
      setEditForm(null);
      setEditImageFile(null);
      setEditImagePreview('');
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/admin/login', { replace: true });
        return;
      }
      setEditError(
        err.response?.data?.message || 'Failed to update product.'
      );
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (deleting || !deletingProduct) return;

    try {
      setDeleting(true);
      await deleteProduct(deletingProduct._id);
      setProducts((prev) =>
        prev.filter((item) => item._id !== deletingProduct._id)
      );
      setSuccessMessage(
        `"${deletingProduct.productName}" deleted successfully.`
      );
      setDeletingProduct(null);
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/admin/login', { replace: true });
        return;
      }
      setError(err.response?.data?.message || 'Failed to delete product.');
      setDeletingProduct(null);
    } finally {
      setDeleting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAdmin();
    } finally {
      navigate('/admin/login', { replace: true });
    }
  };

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F9F8]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#176343] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9F8]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#D4A84B]/35 bg-white shadow-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <Logo />
            <div className="hidden sm:block h-7 w-px bg-gray-200" />
            <h1 className="font-heading text-lg sm:text-xl font-bold text-[#123D2B]">
              Product List
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/admin/upload"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#123D2B] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#176343]"
            >
              <Plus className="h-4 w-4 text-[#D4A84B]" />
              Upload Product
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#008FA8]/40 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#008FA8] transition-colors hover:bg-[#008FA8] hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              View Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#202C29] transition-colors hover:bg-red-50 hover:border-red-300 hover:text-red-700 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {successMessage && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-[#176343]/40 bg-[#176343]/10 p-4 text-sm font-medium text-[#123D2B]"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#176343]" />
              <span>{successMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setSuccessMessage('')}
              className="text-[#123D2B]/70 hover:text-[#123D2B] cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl border border-[#D4A84B]/35 bg-white p-6 space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 animate-pulse">
                <div className="h-16 w-16 rounded-lg bg-gray-200 shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/3 rounded bg-gray-200" />
                  <div className="h-3 w-1/4 rounded bg-gray-200" />
                </div>
                <div className="h-8 w-20 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && products.length === 0 && (
          <div className="mx-auto max-w-md rounded-2xl border border-[#D4A84B]/40 bg-white p-10 text-center shadow-xs">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F9F8] text-[#176343] border border-[#D4A84B]/40">
              <PackageOpen className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-heading text-lg font-semibold text-[#123D2B]">
              No Products Uploaded Yet
            </h2>
            <p className="mt-2 text-sm text-[#202C29]/75">
              Upload your first machinery product to display it on the public
              catalogue.
            </p>
            <Link
              to="/admin/upload"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#123D2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#176343]"
            >
              <Plus className="h-4 w-4 text-[#D4A84B]" />
              Upload Product
            </Link>
          </div>
        )}

        {/* Products Table (Desktop) & Cards (Mobile) */}
        {!loading && products.length > 0 && (
          <>
            <div className="hidden md:block overflow-hidden rounded-2xl border border-[#D4A84B]/40 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#D4A84B]/30 bg-[#123D2B] text-white">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Product</th>
                    <th className="px-5 py-3.5 font-semibold">Category</th>
                    <th className="px-5 py-3.5 font-semibold">Model / Capacity</th>
                    <th className="px-5 py-3.5 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-[#F7F9F8]/80">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#D4A84B]/30 bg-[#F7F9F8] p-1">
                            <img
                              src={product.image?.url}
                              alt={product.productName}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div>
                            <p className="font-heading font-semibold text-[#123D2B]">
                              {product.productName}
                            </p>
                            <p className="mt-0.5 text-xs text-gray-500 line-clamp-1 max-w-xs">
                              {product.shortDescription}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-[#202C29]">
                        <span className="inline-block rounded-full bg-[#008FA8]/10 px-2.5 py-0.5 text-xs font-medium text-[#008FA8]">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#202C29]/85 space-y-1">
                        {product.modelNumber && (
                          <div>Model: {product.modelNumber}</div>
                        )}
                        {product.availableModels && (
                          <div className="text-[#176343] font-medium">
                            {product.availableModels}
                          </div>
                        )}
                        {!product.modelNumber && !product.availableModels && (
                          <span className="text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(product)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#008FA8]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#008FA8] hover:bg-[#008FA8] hover:text-white transition-colors cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingProduct(product)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="grid gap-4 md:hidden">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="rounded-xl border border-[#D4A84B]/35 bg-white p-4 shadow-xs"
                >
                  <div className="flex gap-3.5">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-[#D4A84B]/30 bg-[#F7F9F8] p-1.5">
                      <img
                        src={product.image?.url}
                        alt={product.productName}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-semibold text-[#008FA8]">
                        {product.category}
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#123D2B] truncate">
                        {product.productName}
                      </h3>
                      {product.modelNumber && (
                        <p className="text-xs text-gray-600">
                          Model: {product.modelNumber}
                        </p>
                      )}
                      {product.availableModels && (
                        <p className="text-xs font-medium text-[#176343]">
                          {product.availableModels}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(product)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#008FA8]/40 bg-white px-3 py-2 text-xs font-semibold text-[#008FA8] hover:bg-[#008FA8] hover:text-white cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingProduct(product)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Edit Product Modal */}
      {editingProduct && editForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={closeEditModal}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#D4A84B]/50 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D4A84B]/30 bg-white px-5 py-4 sm:px-6">
              <h2 className="font-heading text-lg sm:text-xl font-bold text-[#123D2B]">
                Edit Product
              </h2>
              <button
                type="button"
                onClick={closeEditModal}
                className="rounded-lg p-2 text-gray-500 hover:bg-[#F7F9F8] hover:text-[#123D2B] cursor-pointer"
                aria-label="Close edit modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-5 sm:p-6 space-y-5">
              {editError && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{editError}</span>
                </div>
              )}

              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#202C29]">
                      Product Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editForm.productName}
                      onChange={(e) =>
                        setEditForm((p) => ({ ...p, productName: e.target.value }))
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#176343]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#202C29]">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editForm.category}
                      onChange={(e) =>
                        setEditForm((p) => ({ ...p, category: e.target.value }))
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#176343]"
                      required
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-[#202C29]">
                        Model Number
                      </label>
                      <input
                        type="text"
                        value={editForm.modelNumber}
                        onChange={(e) =>
                          setEditForm((p) => ({ ...p, modelNumber: e.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#176343]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#202C29]">
                        Available Models / Capacity
                      </label>
                      <input
                        type="text"
                        value={editForm.availableModels}
                        onChange={(e) =>
                          setEditForm((p) => ({
                            ...p,
                            availableModels: e.target.value,
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#176343]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#202C29]">
                      Short Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={editForm.shortDescription}
                      onChange={(e) =>
                        setEditForm((p) => ({
                          ...p,
                          shortDescription: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#176343]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#202C29]">
                      Industries Used In
                    </label>
                    <textarea
                      rows={2}
                      value={editForm.industriesUsedIn}
                      onChange={(e) =>
                        setEditForm((p) => ({
                          ...p,
                          industriesUsedIn: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#176343]"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Image */}
                  <div>
                    <label className="block text-sm font-semibold text-[#202C29]">
                      Product Image
                    </label>
                    <div className="mt-1.5 rounded-xl border border-[#D4A84B]/40 bg-[#F7F9F8] p-3">
                      <div className="flex h-44 items-center justify-center rounded-lg bg-white p-2">
                        {editImagePreview ? (
                          <img
                            src={editImagePreview}
                            alt="Product preview"
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <ImageIcon className="h-10 w-10 text-gray-300" />
                        )}
                      </div>
                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="text-xs text-gray-500 truncate max-w-[200px]">
                          {editImageFile ? editImageFile.name : 'Current image'}
                        </span>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="rounded-md border border-[#008FA8]/40 bg-white px-2.5 py-1 text-xs font-semibold text-[#008FA8] hover:bg-[#008FA8] hover:text-white cursor-pointer"
                        >
                          Replace Image
                        </button>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                        onChange={(e) => handleEditImageChange(e.target.files?.[0])}
                        className="hidden"
                      />
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-semibold text-[#202C29]">
                        Key Features
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setEditForm((p) => ({
                            ...p,
                            features: [...p.features, ''],
                          }))
                        }
                        className="inline-flex items-center gap-1 rounded-md bg-[#176343]/10 px-2 py-1 text-xs font-semibold text-[#176343] hover:bg-[#176343] hover:text-white cursor-pointer"
                      >
                        <Plus className="h-3 w-3" /> Add
                      </button>
                    </div>
                    <div className="mt-2 space-y-2">
                      {editForm.features.map((feat, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={feat}
                            onChange={(e) => {
                              const updated = [...editForm.features];
                              updated[idx] = e.target.value;
                              setEditForm((p) => ({ ...p, features: updated }));
                            }}
                            className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-[#176343]"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = editForm.features.filter(
                                (_, i) => i !== idx
                              );
                              setEditForm((p) => ({
                                ...p,
                                features: updated.length ? updated : [''],
                              }));
                            }}
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Specifications */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-semibold text-[#202C29]">
                        Technical Specifications
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setEditForm((p) => ({
                            ...p,
                            specifications: [
                              ...p.specifications,
                              { key: '', value: '' },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1 rounded-md bg-[#176343]/10 px-2 py-1 text-xs font-semibold text-[#176343] hover:bg-[#176343] hover:text-white cursor-pointer"
                      >
                        <Plus className="h-3 w-3" /> Add
                      </button>
                    </div>
                    <div className="mt-2 space-y-2">
                      {editForm.specifications.map((spec, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="text"
                            value={spec.key}
                            placeholder="Key"
                            onChange={(e) => {
                              const updated = [...editForm.specifications];
                              updated[idx] = {
                                ...updated[idx],
                                key: e.target.value,
                              };
                              setEditForm((p) => ({
                                ...p,
                                specifications: updated,
                              }));
                            }}
                            className="w-1/2 rounded-lg border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-[#176343]"
                          />
                          <input
                            type="text"
                            value={spec.value}
                            placeholder="Value"
                            onChange={(e) => {
                              const updated = [...editForm.specifications];
                              updated[idx] = {
                                ...updated[idx],
                                value: e.target.value,
                              };
                              setEditForm((p) => ({
                                ...p,
                                specifications: updated,
                              }));
                            }}
                            className="w-1/2 rounded-lg border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-[#176343]"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const updated = editForm.specifications.filter(
                                (_, i) => i !== idx
                              );
                              setEditForm((p) => ({
                                ...p,
                                specifications: updated.length
                                  ? updated
                                  : [{ key: '', value: '' }],
                              }));
                            }}
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={saving}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-[#202C29] hover:bg-[#F7F9F8] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#123D2B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#176343] disabled:opacity-60 cursor-pointer"
                >
                  {saving ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 text-[#D4A84B]" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => !deleting && setDeletingProduct(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-heading text-lg font-bold text-[#123D2B]">
              Delete Product?
            </h2>
            <p className="mt-2 text-sm text-[#202C29]/80">
              Are you sure you want to delete{' '}
              <span className="font-semibold text-[#123D2B]">
                {deletingProduct.productName}
              </span>
              ? This will permanently remove the product and its image.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingProduct(null)}
                disabled={deleting}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-[#202C29] hover:bg-[#F7F9F8] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60 cursor-pointer"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
