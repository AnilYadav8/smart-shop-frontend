import React, { useState } from 'react';
import './companymanagement.css';
import STATE_CITIES from './indiancities.json';
import Table from './Common/Table';

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const initialFormState = {
  shopStructure: 'single',
  companyName: '',
  gstNumber: '',
  status: 'Active',
  businessType: '',
  panNumber: '',
  logoFile: null,
  logoName: '',
  gstCertificateFile: null,
  gstCertificateName: '',
  ownerName: '',
  phone: '+91 ',
  email: '',
  streetAddress: '',
  city: '',
  state: '',
  pinCode: '',
};

const countWords = (text) => {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
};

export default function CompanyManagement() {
  const [companies, setCompanies] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  
  const [currentPage , setCurrentPage]= useState(1);
  const [rowPage , setRowPage] = useState(10);

  
  const normalizedCityMap = Object.fromEntries(
    Object.entries(STATE_CITIES || {}).map(([stateKey, cityList]) => [
      stateKey.trim().toLowerCase(),
      Array.isArray(cityList) ? cityList : [],
    ])
  );

  const availableCities = formData.state
    ? normalizedCityMap[formData.state.trim().toLowerCase()] || []
    : [];

  const handleOpenForm = () => {
    setFormData(initialFormState);
    setErrors({});
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setErrors({});
  };

  const validateField = (name, value, currentForm = formData) => {
    if (name === 'phone') {
      const digitsOnly = value.replace(/^\+91\s*/, '').replace(/\D/g, '');
      if (!digitsOnly) return 'Phone number is required.';
      if (digitsOnly.length < 10) return 'Phone number must be at least 10 digits.';
      return '';
    }

    if (name === 'email') {
      if (!value.trim()) return 'Email is required.';
      if (!value.includes('@') || !value.toLowerCase().endsWith('.com')) {
        return 'Email must include "@" and end with ".com".';
      }
      if (!/^[^\s@]+@[^\s@]+\.com$/i.test(value.trim())) {
        return 'Please enter a valid email address ending with ".com".';
      }
      return '';
    }

    if (name === 'pinCode') {
      const cleaned = value.trim();
      if (!cleaned) return 'PIN Code is required.';
      if (!/^\d+$/.test(cleaned)) {
        return 'Only numeric values (0–9) are allowed with no spaces or special characters.';
      }
      if (!/^[1-9]/.test(cleaned)) {
        return 'The first digit of PIN Code must be between 1 and 9.';
      }
      if (cleaned.length !== 6) {
        return 'PIN Code must contain exactly 6 digits.';
      }
      return '';
    }

    if (['streetAddress', 'city', 'state', 'pinCode'].includes(name)) {
      const combinedAddress = [
        currentForm.streetAddress,
        currentForm.city,
        currentForm.state,
        currentForm.pinCode,
      ]
        .join(' ')
        .trim();

      if (countWords(combinedAddress) > 50) {
        return 'Address cannot exceed 50 words.';
      }
      return '';
    }

    return '';
  };

  const validateAll = (data) => {
    const nextErrors = { ...errors };

    const phoneErr = validateField('phone', data.phone, data);
    if (phoneErr) nextErrors.phone = phoneErr;
    else delete nextErrors.phone;

    const emailErr = validateField('email', data.email, data);
    if (emailErr) nextErrors.email = emailErr;
    else delete nextErrors.email;

    const pinErr = validateField('pinCode', data.pinCode, data);
    if (pinErr) nextErrors.pinCode = pinErr;
    else delete nextErrors.pinCode;

    const addressErr = validateField('streetAddress', data.streetAddress, data);
    if (addressErr) nextErrors.address = addressErr;
    else delete nextErrors.address;

    if (data.logoFile && data.logoFile.size > MAX_FILE_SIZE_BYTES) {
      nextErrors.logoError = 'Company Logo size must be 2 MB or less.';
    }

    if (data.gstCertificateFile && data.gstCertificateFile.size > MAX_FILE_SIZE_BYTES) {
      nextErrors.gstCertificateError = 'GST Certificate size must be 2 MB or less.';
    }

    return Object.fromEntries(
      Object.entries(nextErrors).filter(([, msg]) => Boolean(msg))
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === 'phone') {
      const rawAfter91 = value.startsWith('+91') ? value.slice(3) : value;
      const digitsOnly = rawAfter91.replace(/\D/g, '');
      nextValue = `+91 ${digitsOnly}`;
    } else if (name === 'pinCode') {
      nextValue = value.replace(/\D/g, '').slice(0, 6);
    }

    const updatedForm = {
      ...formData,
      [name]: nextValue,
      ...(name === 'state' ? { city: '' } : {}),
    };
    setFormData(updatedForm);

    if (name === 'phone') {
      const digitsOnly = nextValue.replace(/^\+91\s*/, '');
      setErrors((prev) => ({
        ...prev,
        phone: digitsOnly.length >= 10 ? '' : prev.phone,
      }));
    } else if (name === 'email') {
      setErrors((prev) => ({
        ...prev,
        email: validateField('email', nextValue, updatedForm),
      }));
    } else if (name === 'pinCode') {
      setErrors((prev) => ({
        ...prev,
        pinCode: validateField('pinCode', nextValue, updatedForm),
        address: validateField('pinCode', nextValue, updatedForm),
      }));
    } else if (['streetAddress', 'city', 'state'].includes(name)) {
      setErrors((prev) => ({
        ...prev,
        address: validateField(name, nextValue, updatedForm),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'phone' || name === 'email' || name === 'pinCode') {
      const msg = validateField(name, value, formData);
      setErrors((prev) => ({ ...prev, [name]: msg }));
    }
  };

  const handleFileChange = (e, fileKey, nameKey, errorKey, label) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFormData((prev) => ({ ...prev, [fileKey]: null, [nameKey]: '' }));
      setErrors((prev) => ({ ...prev, [errorKey]: '' }));
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      e.target.value = '';
      setFormData((prev) => ({ ...prev, [fileKey]: null, [nameKey]: '' }));
      setErrors((prev) => ({
        ...prev,
        [errorKey]: `${label} size must be 2 MB or less.`,
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, [errorKey]: '' }));
    setFormData((prev) => ({ ...prev, [fileKey]: file, [nameKey]: file.name }));
  };

  const handleSaveCompany = async (e) => {
    e.preventDefault();
    if (!formData.companyName.trim() || !formData.ownerName.trim()) return;

    const validationErrors = validateAll(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = new FormData();
    payload.append('shopStructure', formData.shopStructure);
    payload.append('companyName', formData.companyName.trim());
    payload.append('gstNumber', formData.gstNumber.trim());
    payload.append('status', formData.status);
    payload.append('businessType', formData.businessType);
    payload.append('panNumber', formData.panNumber.trim());
    payload.append('ownerName', formData.ownerName.trim());
    payload.append('phone', formData.phone.trim());
    payload.append('email', formData.email.trim());
    payload.append('streetAddress', formData.streetAddress.trim());
    payload.append('city', formData.city);
    payload.append('state', formData.state);
    payload.append('pinCode', formData.pinCode.trim());

    if (formData.logoFile) {
      payload.append('logo', formData.logoFile);
    }
    if (formData.gstCertificateFile) {
      payload.append('gstCertificate', formData.gstCertificateFile);
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/companies`, {
        method: 'POST',
        body: payload,
      });
      const data = await response.json();

      if (!response.ok) {
        setErrors((prev) => ({
          ...prev,
          submitError: data.message || 'Failed to save company on server.',
        }));
        return;
      }

      const savedCompany = data.company || {
        ...formData,
        id: data.id || Date.now(),
        shopsCount: formData.shopStructure === 'single' ? 1 : 2,
      };

      setCompanies((prev) => [savedCompany, ...prev]);
      setIsFormOpen(false);
      setErrors({});
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        submitError: 'Network error while saving company.',
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalAddressWords = countWords(
    [formData.streetAddress, formData.city, formData.state, formData.pinCode].join(' ')
  );

  return (
    <div className="cm-container">
      <div className="cm-header">
        <h2>Registered Companies</h2>
        <button type="button" className="cm-btn cm-btn-primary" onClick={handleOpenForm}>
          Add Form
        </button>
      </div>
<div className="cm-card">

  <div className="cm-subbar">
    Company Type Setup
  </div>

  <Table
    columns={[
      { key: "companyName", label: "Company Name" },
      { key: "ownerName", label: "Owner Name" },
      { key: "shopsCount", label: "Shops" },
      { key: "gstNumber", label: "GSTIN" },
      { key: "status", label: "Status" }
    ]}
    data={companies}
  />

</div>


      {isFormOpen && (
        <div className="cm-backdrop" onClick={handleCloseForm}>
          <div className="cm-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cm-drawer-header">
              <div className="cm-drawer-title-group">
                <button
                  type="button"
                  className="cm-close-btn cm-close-btn-orange"
                  onClick={handleCloseForm}
                  aria-label="Close Add New Company form"
                >
                  ✕
                </button>
                <h3>Add New Company</h3>
              </div>
            </div>

            <form id="cmAddForm" className="cm-drawer-body" onSubmit={handleSaveCompany} noValidate>
              <div>
                <h4 className="cm-section-title">Shop Setup</h4>
                <div className="cm-radio-row">
                  <label
                    className={`cm-radio-label ${
                      formData.shopStructure === 'single' ? 'active' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="shopStructure"
                      value="single"
                      checked={formData.shopStructure === 'single'}
                      onChange={handleChange}
                    />
                    Single Shop
                  </label>
                  <label
                    className={`cm-radio-label ${
                      formData.shopStructure === 'multiple' ? 'active' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="shopStructure"
                      value="multiple"
                      checked={formData.shopStructure === 'multiple'}
                      onChange={handleChange}
                    />
                    Multiple Shops
                  </label>
                </div>
              </div>

              <div>
                <h4 className="cm-section-title">Company Info</h4>
                <div className="cm-grid-3">
                  <div className="cm-field">
                    <label>
                      Company Name <span className="cm-req">*</span>
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      placeholder="Company Name"
                      value={formData.companyName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="cm-field">
                    <label>GST Number</label>
                    <input
                      type="text"
                      name="gstNumber"
                      placeholder="GST Number"
                      value={formData.gstNumber}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="cm-field">
                    <label>Status</label>
                    <select name="status" value={formData.status} onChange={handleChange}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>

                  <div className="cm-field">
                    <label>Business Type</label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                    >
                      <option value="">Select Business Type</option>
                      <option value="Retail">Retail</option>
                      <option value="Wholesale">Wholesale</option>
                    </select>
                  </div>

                  <div className="cm-field">
                    <label>PAN</label>
                    <input
                      type="text"
                      name="panNumber"
                      placeholder="PAN"
                      value={formData.panNumber}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="cm-field">
                    <label>Company Logo (Max 2 MB)</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleFileChange(e, 'logoFile', 'logoName', 'logoError', 'Company Logo')
                      }
                    />
                    {errors.logoError && (
                      <span style={{ color: '#dc2626', fontSize: '12px' }}>
                        {errors.logoError}
                      </span>
                    )}
                    {!errors.logoError && formData.logoName && <span>{formData.logoName}</span>}
                  </div>

                  <div className="cm-field">
                    <label>GST Certificate (Max 2 MB)</label>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) =>
                        handleFileChange(
                          e,
                          'gstCertificateFile',
                          'gstCertificateName',
                          'gstCertificateError',
                          'GST Certificate'
                        )
                      }
                    />
                    {errors.gstCertificateError && (
                      <span style={{ color: '#dc2626', fontSize: '12px' }}>
                        {errors.gstCertificateError}
                      </span>
                    )}
                    {!errors.gstCertificateError && formData.gstCertificateName && (
                      <span>{formData.gstCertificateName}</span>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="cm-section-title">Contact Info</h4>
                <div className="cm-grid-3">
                  <div className="cm-field">
                    <label>
                      Owner Name <span className="cm-req">*</span>
                    </label>
                    <input
                      type="text"
                      name="ownerName"
                      placeholder="Owner Name"
                      value={formData.ownerName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="cm-field">
                    <label>
                      Phone <span className="cm-req">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      inputMode="numeric"
                      placeholder="+91 10-digit Phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    />
                    {errors.phone && (
                      <span style={{ color: '#dc2626', fontSize: '12px' }}>{errors.phone}</span>
                    )}
                  </div>

                  <div className="cm-field">
                    <label>
                      Email <span className="cm-req">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    />
                    {errors.email && (
                      <span style={{ color: '#dc2626', fontSize: '12px' }}>{errors.email}</span>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="cm-section-title">Address</h4>
                <div className="cm-grid-3">
                  <div className="cm-field cm-span-3">
                    <label>Street Address</label>
                    <input
                      type="text"
                      name="streetAddress"
                      placeholder="Street Address"
                      value={formData.streetAddress}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="cm-field">
                    <label>State</label>
                    <select name="state" value={formData.state} onChange={handleChange}>
                      <option value="">Select State</option>
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="cm-field">
                    <label>City</label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      disabled={!formData.state}
                    >
                      <option value="">
                        {!formData.state
                          ? 'Select State First'
                          : availableCities.length > 0
                            ? 'Select City'
                            : 'No Cities Found'}
                      </option>
                      {availableCities.map((ct, idx) => (
                        <option key={`${ct}-${idx}`} value={ct}>
                          {ct}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="cm-field">
                    <label>
                      PIN Code <span className="cm-req">*</span>
                    </label>
                    <input
                      type="text"
                      name="pinCode"
                      inputMode="numeric"
                      maxLength={6}
                      placeholder="6-digit PIN Code"
                      value={formData.pinCode}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    />
                    {errors.pinCode && (
                      <span style={{ color: '#dc2626', fontSize: '12px' }}>{errors.pinCode}</span>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: '6px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '12px',
                  }}
                >
                  <span style={{ color: errors.address ? '#dc2626' : '#64748b' }}>
                    {errors.address || ''}
                  </span>
                  <span style={{ color: totalAddressWords > 50 ? '#dc2626' : '#64748b' }}>
                    {totalAddressWords}/50 words
                  </span>
                </div>
              </div>

              {errors.submitError && (
                <div style={{ color: '#dc2626', fontSize: '13px' }}>{errors.submitError}</div>
              )}
            </form>

            <div className="cm-drawer-footer">
              <button
                type="button"
                className="cm-btn cm-btn-secondary"
                onClick={handleCloseForm}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="cmAddForm"
                className="cm-btn cm-btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : 'Save Company'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}