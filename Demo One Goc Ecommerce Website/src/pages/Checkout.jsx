import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import { useAuth } from '../store/AuthContext';
import { formatPrice } from '../utils/formatters';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  country: 'US',
};

function validateForm(form, userEmail) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = 'Required';
  if (!form.lastName.trim()) errors.lastName = 'Required';
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = 'Valid email required';
  if (!form.address.trim()) errors.address = 'Required';
  if (!form.city.trim()) errors.city = 'Required';
  if (!form.state.trim()) errors.state = 'Required';
  if (!form.zip.trim()) errors.zip = 'Required';
  return errors;
}

export default function Checkout() {
  const { items, subtotal } = useCart();
  const { user } = useAuth();

  const [form, setForm] = useState({
    ...initialForm,
    email: user?.email || '',
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
  });
  const [errors, setErrors] = useState({});

  const shipping = subtotal >= 35 ? 0 : 5.99;
  const total = subtotal + shipping;

  function update(key, val) {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => { const n = { ...e }; delete n[key]; return n; });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validateForm(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    // "Place order" is disabled — client-only UI
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4">
        <h2 className="text-xl font-semibold text-gray-700">Your cart is empty.</h2>
        <Link to="/collections" className="btn-primary">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-serif mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Contact */}
            <section className="card p-6">
              <h2 className="text-base font-bold text-gray-900 mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="First Name" id="firstName" value={form.firstName} onChange={(v) => update('firstName', v)} error={errors.firstName} placeholder="Jane" />
                <Field label="Last Name" id="lastName" value={form.lastName} onChange={(v) => update('lastName', v)} error={errors.lastName} placeholder="Doe" />
                <div className="sm:col-span-2">
                  <Field label="Email Address" id="email" type="email" value={form.email} onChange={(v) => update('email', v)} error={errors.email} placeholder="jane@example.com" />
                </div>
                <div className="sm:col-span-2">
                  <Field label="Phone (optional)" id="phone" type="tel" value={form.phone} onChange={(v) => update('phone', v)} error={errors.phone} placeholder="+1 555 000 0000" />
                </div>
              </div>
            </section>

            {/* Shipping */}
            <section className="card p-6">
              <h2 className="text-base font-bold text-gray-900 mb-4">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Field label="Street Address" id="address" value={form.address} onChange={(v) => update('address', v)} error={errors.address} placeholder="123 Main Street" />
                </div>
                <Field label="City" id="city" value={form.city} onChange={(v) => update('city', v)} error={errors.city} placeholder="New York" />
                <Field label="State / Province" id="state" value={form.state} onChange={(v) => update('state', v)} error={errors.state} placeholder="NY" />
                <Field label="ZIP / Postal Code" id="zip" value={form.zip} onChange={(v) => update('zip', v)} error={errors.zip} placeholder="10001" />
                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                  <select
                    id="country"
                    value={form.country}
                    onChange={(e) => update('country', e.target.value)}
                    className="input"
                  >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="GB">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="PK">Pakistan</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Payment notice */}
            <section className="card p-6">
              <h2 className="text-base font-bold text-gray-900 mb-3">Payment</h2>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
                <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-sm text-amber-700">
                  <p className="font-semibold">Payment integration not available</p>
                  <p className="mt-0.5 text-amber-600">This is a demo frontend. No real payment is processed. The "Place Order" button is disabled.</p>
                </div>
              </div>
            </section>

            {/* Submit */}
            <button
              type="submit"
              disabled
              className="btn-primary w-full py-4 text-base opacity-60 cursor-not-allowed"
            >
              Place Order — Coming Soon
            </button>
          </form>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-2">
          <div className="card p-6 sticky top-24 space-y-4">
            <h2 className="text-base font-bold text-gray-900">Order Summary</h2>
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <img src={item.images?.[0]} alt={item.title} className="w-12 h-14 object-cover rounded-lg border border-gray-100" />
                    <span className="badge absolute -top-1.5 -right-1.5 w-5 h-5 text-xs">{item.quantity}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 line-clamp-2">{item.title}</p>
                  </div>
                  <p className="text-xs font-semibold text-gray-800 flex-shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-100 pt-3 space-y-1.5">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-green-600 font-medium">Free</span> : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-gray-900 border-t border-gray-100 pt-2 mt-1">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, id, value, onChange, error, placeholder, type = 'text' }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`input ${error ? 'border-red-400 ring-2 ring-red-100' : ''}`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
