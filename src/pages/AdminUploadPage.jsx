import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Upload,
  Plus,
  Trash2,
  LogOut,
  ExternalLink,
  Image as ImageIcon,
  X,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import Logo from '../components/Logo';
import { logoutAdmin, uploadProduct, verifyAdmin } from '../services/api';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const createInitialFormState = () => ({
  productName: '',
  category: '',
  modelNumber: '',
  shortDescription: '',
  availableModels: '',
  industriesUsedIn: '',
  features: [''],
  specifications: [{ key: '', value: '' }],
});

export default function AdminUploadPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [authChecking, setAuthChecking] = useState(true);
  const [form, setForm] = useState(createInitialFormState);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    let active = true;
    verifyAdmin()
      .then(() => {
        if (active) setAuthChecking(false);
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
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFeatureChange = (index, value) => {
    setForm((prev) => {
      const updated = [...prev.features];
      updated[index] = value;
      return { ...prev, features: updated };
    });
  };

  const addFeature = () => {
    setForm((prev) => ({ ...prev, features: [...prev.features, ''] }));
  };

  const removeFeature = (index) => {
    setForm((prev) => {
      const updated = prev.features.filter((_, i) => i !== index);
      return { ...prev, features: updated.length ? updated : [''] };
    });
  };

  const handleSpecChange = (index, part, value) => {
    setForm((prev) => {
      const updated = [...prev.specifications];
      updated[index] = { ...updated[index], [part]: value };
      return { ...prev, specifications: updated };
    });
  };

  const addSpecification = () => {
    setForm((prev) => ({
      ...prev,
      specifications: [...prev.specifications, { key: '', value: '' }],
    }));
  };

  const removeSpecification = (index) => {
    setForm((prev) => {
      const updated = prev.specifications.filter((_, i) => i !== index);
      return {
        ...prev,
        specifications: updated.length ? updated : [{ key: '', value: '' }],
      };
    });
  };

  const validateAndSetImage = (file) => {
    if (!file) return;
    setError('');

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Invalid image format. Please select a JPG, JPEG, PNG, or WebP file.');
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError('Image size must not exceed 5MB.');
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(null);
    setImagePreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSetImage(file);
  };

  const resetForm = () => {
    setForm(createInitialFormState());
    removeImage();
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setError('');
    setSuccessMessage('');

    if (!form.productName.trim() || !form.category.trim() || !form.shortDescription.trim()) {
      setError('Product Name, Category, and Short Description are required.');
      return;
    }

    if (!imageFile) {
      setError('Please upload a product image.');
      return;
    }

    const cleanFeatures = form.features.map((f) => f.trim()).filter(Boolean);
    const cleanSpecs = form.specifications
      .map((s) => ({ key: s.key.trim(), value: s.value.trim() }))
      .filter((s) => s.key && s.value);

    const payload = new FormData();
    payload.append('productName', form.productName.trim());
    payload.append('category', form.category.trim());
    payload.append('modelNumber', form.modelNumber.trim());
    payload.append('shortDescription', form.shortDescription.trim());
    payload.append('availableModels', form.availableModels.trim());
    payload.append('industriesUsedIn', form.industriesUsedIn.trim());
    payload.append('features', JSON.stringify(cleanFeatures));
    payload.append('specifications', JSON.stringify(cleanSpecs));
    payload.append('image', imageFile);

    try {
      setSubmitting(true);
      await uploadProduct(payload);
      setSuccessMessage('Product uploaded successfully and is now live on the website.');
      resetForm();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/admin/login', { replace: true });
        return;
      }
      setError(
        err.response?.data?.message ||
          'Upload failed. Your form data has been preserved so you can try again.'
      );
    } finally {
      setSubmitting(false);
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
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#D4A84B]/35 bg-white shadow-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <Logo />
            <div className="hidden sm:block h-7 w-px bg-gray-200" />
            <h1 className="font-heading text-lg sm:text-xl font-bold text-[#123D2B]">
              Upload Product
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/admin/products"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#176343]/40 bg-[#176343]/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#123D2B] transition-colors hover:bg-[#176343] hover:text-white"
            >
              Product List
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

      {/* Form Container */}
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

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#D4A84B]/40 bg-white p-5 sm:p-8 shadow-sm"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Left Column */}
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="productName"
                  className="block text-sm font-semibold text-[#202C29]"
                >
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="productName"
                  type="text"
                  value={form.productName}
                  onChange={(e) => handleFieldChange('productName', e.target.value)}
                  placeholder="e.g. S.S Pulverizer"
                  className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="block text-sm font-semibold text-[#202C29]"
                >
                  Category <span className="text-red-500">*</span>
                </label>
                <input
                  id="category"
                  type="text"
                  value={form.category}
                  onChange={(e) => handleFieldChange('category', e.target.value)}
                  placeholder="e.g. Agro Food Processing Machinery"
                  className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modelNumber"
                    className="block text-sm font-semibold text-[#202C29]"
                  >
                    Model Number
                  </label>
                  <input
                    id="modelNumber"
                    type="text"
                    value={form.modelNumber}
                    onChange={(e) => handleFieldChange('modelNumber', e.target.value)}
                    placeholder="e.g. KMS-PV-500"
                    className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="availableModels"
                    className="block text-sm font-semibold text-[#202C29]"
                  >
                    Available Models / Capacity
                  </label>
                  <input
                    id="availableModels"
                    type="text"
                    value={form.availableModels}
                    onChange={(e) =>
                      handleFieldChange('availableModels', e.target.value)
                    }
                    placeholder="e.g. 1 HP to 15 HP"
                    className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="shortDescription"
                  className="block text-sm font-semibold text-[#202C29]"
                >
                  Short Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="shortDescription"
                  rows={4}
                  value={form.shortDescription}
                  onChange={(e) =>
                    handleFieldChange('shortDescription', e.target.value)
                  }
                  placeholder="Describe the machine, its application, and key advantages..."
                  className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="industriesUsedIn"
                  className="block text-sm font-semibold text-[#202C29]"
                >
                  Industries Used In
                </label>
                <textarea
                  id="industriesUsedIn"
                  rows={2}
                  value={form.industriesUsedIn}
                  onChange={(e) =>
                    handleFieldChange('industriesUsedIn', e.target.value)
                  }
                  placeholder="e.g. Bakery, Food Grains, Spices, Flour Mills"
                  className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              {/* Product Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-[#202C29]">
                  Product Image <span className="text-red-500">*</span>
                </label>
                <p className="mt-0.5 text-xs text-gray-500">
                  JPG, JPEG, PNG, or WebP. Maximum file size 5MB.
                </p>

                {!imagePreview ? (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
                      dragActive
                        ? 'border-[#176343] bg-[#176343]/5'
                        : 'border-gray-300 bg-[#F7F9F8] hover:border-[#008FA8]'
                    }`}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#176343] shadow-xs border border-[#D4A84B]/40">
                      <ImageIcon className="h-6 w-6" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#202C29]">
                      Drag &amp; drop product image here, or{' '}
                      <span className="text-[#176343] underline">browse</span>
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      High-resolution machinery image recommended
                    </p>
                  </div>
                ) : (
                  <div className="mt-2 rounded-xl border border-[#D4A84B]/40 bg-[#F7F9F8] p-3">
                    <div className="relative flex h-56 items-center justify-center rounded-lg bg-white p-2">
                      <img
                        src={imagePreview}
                        alt="Product preview"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-medium text-[#202C29]/75">
                        {imageFile?.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="rounded-md border border-[#008FA8]/40 bg-white px-2.5 py-1 text-xs font-semibold text-[#008FA8] hover:bg-[#008FA8] hover:text-white cursor-pointer"
                        >
                          Replace
                        </button>
                        <button
                          type="button"
                          onClick={removeImage}
                          className="rounded-md border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  onChange={(e) => validateAndSetImage(e.target.files?.[0])}
                  className="hidden"
                />
              </div>

              {/* Key Features */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-semibold text-[#202C29]">
                    Key Features
                  </label>
                  <button
                    type="button"
                    onClick={addFeature}
                    className="inline-flex items-center gap-1 rounded-md bg-[#176343]/10 px-2.5 py-1 text-xs font-semibold text-[#176343] hover:bg-[#176343] hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Feature
                  </button>
                </div>

                <div className="mt-2 space-y-2">
                  {form.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => handleFeatureChange(index, e.target.value)}
                        placeholder={`Feature ${index + 1} (e.g. Fast grinding)`}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                      />
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        aria-label="Remove feature"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Specifications */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-semibold text-[#202C29]">
                    Technical Specifications
                  </label>
                  <button
                    type="button"
                    onClick={addSpecification}
                    className="inline-flex items-center gap-1 rounded-md bg-[#176343]/10 px-2.5 py-1 text-xs font-semibold text-[#176343] hover:bg-[#176343] hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Specification
                  </button>
                </div>

                <div className="mt-2 space-y-2">
                  {form.specifications.map((spec, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={spec.key}
                        onChange={(e) =>
                          handleSpecChange(index, 'key', e.target.value)
                        }
                        placeholder="e.g. Motor Power"
                        className="w-1/2 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                      />
                      <input
                        type="text"
                        value={spec.value}
                        onChange={(e) =>
                          handleSpecChange(index, 'value', e.target.value)
                        }
                        placeholder="e.g. 5 HP"
                        className="w-1/2 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#176343] focus:ring-2 focus:ring-[#176343]/20"
                      />
                      <button
                        type="button"
                        onClick={() => removeSpecification(index)}
                        className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        aria-label="Remove specification"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-gray-100 pt-6">
            <button
              type="button"
              onClick={resetForm}
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#202C29] transition-colors hover:bg-[#F7F9F8] disabled:opacity-60 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Form
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-[#123D2B] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#176343] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Uploading Product...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 text-[#D4A84B]" />
                  Upload Product
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
