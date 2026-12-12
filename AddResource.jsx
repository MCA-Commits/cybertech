
import React, { useState } from "react";
import "./AddResource.css";

export default function AddResource() {
  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    condition: "Good",
    availability: "Available",
    location: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("Image size must be below 5 MB.");
        return;
      }

      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please upload a resource image.");
      return;
    }

    // Frontend demo submission
    console.log("Resource Details:", form);
    console.log("Uploaded Image:", image);

    setSuccess(true);

    setForm({
      title: "",
      category: "",
      description: "",
      condition: "Good",
      availability: "Available",
      location: "",
    });

    setImage(null);
    setPreview("");
  };

  return (
    <div className="resource-page">

      {/* Background Animation */}
      <div className="bg-circle circle-one"></div>
      <div className="bg-circle circle-two"></div>

      {/* Hero Section */}
      <section className="resource-hero">
        <div className="hero-content">
          <span className="hero-tag">
            ♻️ SHARE MORE, WASTE LESS
          </span>

          <h1>
            Give Your Items
            <br />
            <span>A New Life.</span>
          </h1>

          <p>
            Turn unused things into valuable resources.
            Share with your community and make someone's
            day better with LIFELOOP.
          </p>

          <div className="hero-stats">
            <div>
              <h3>🌍</h3>
              <span>Help Community</span>
            </div>
            <div>
              <h3>💚</h3>
              <span>Reduce Waste</span>
            </div>
            <div>
              <h3>🤝</h3>
              <span>Share Resources</span>
            </div>
          </div>
        </div>

        <div className="hero-illustration">
          <div className="illustration-card">
            <div className="gift-icon">🎁</div>
            <h2>Share Happiness</h2>
            <p>One small action can make a big difference.</p>
            <div className="floating-emoji emoji-one">📚</div>
            <div className="floating-emoji emoji-two">🌱</div>
            <div className="floating-emoji emoji-three">👕</div>
          </div>
        </div>
      </section>

      {/* Main Form */}
      <section className="resource-container">

        <div className="form-heading">
          <span className="section-label">CONTRIBUTE TO COMMUNITY</span>
          <h2>Add a New Resource</h2>
          <p>Fill in the details below to share your item.</p>
        </div>

        {success && (
          <div className="success-message">
            <span>✅</span>
            Resource submitted successfully!
          </div>
        )}

        <form className="resource-form" onSubmit={handleSubmit}>

          {/* Image Upload */}
          <div className="upload-section">
            <h3>📸 Resource Image</h3>
            <p>Upload a clear image of your item (Maximum 5 MB).</p>

            <label className="upload-box">
              {preview ? (
                <img
                  src={preview}
                  alt="Resource preview"
                  className="image-preview"
                />
              ) : (
                <div className="upload-placeholder">
                  <div className="upload-icon">☁️</div>
                  <h4>Drop your image here</h4>
                  <span>or click to browse files</span>
                  <small>PNG, JPG, JPEG supported</small>
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                hidden
              />
            </label>

            {preview && (
              <button
                type="button"
                className="remove-image"
                onClick={() => {
                  setImage(null);
                  setPreview("");
                }}
              >
                ✕ Remove Image
              </button>
            )}
          </div>

          <div className="form-divider"></div>

          {/* Item Details */}
          <div className="form-section">
            <h3>📝 Item Information</h3>

            <div className="form-grid">

              <div className="form-group">
                <label>Resource Name *</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Study Table, Bicycle..."
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option>Electronics</option>
                  <option>Books & Education</option>
                  <option>Clothing</option>
                  <option>Furniture</option>
                  <option>Food & Essentials</option>
                  <option>Sports Equipment</option>
                  <option>Household Items</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>Item Description *</label>
                <textarea
                  name="description"
                  placeholder="Describe your resource, its features and how someone can use it..."
                  value={form.description}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>

              <div className="form-group">
                <label>Item Condition *</label>
                <select
                  name="condition"
                  value={form.condition}
                  onChange={handleChange}
                >
                  <option>New</option>
                  <option>Like New</option>
                  <option>Good</option>
                  <option>Fair</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter your city or area"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>
          </div>

          <div className="form-divider"></div>

          {/* Availability */}
          <div className="form-section">
            <h3>📦 Availability Status</h3>
            <p className="availability-description">
              Select the current status of your resource.
            </p>

            <div className="availability-options">

              <label className={
                form.availability === "Available"
                  ? "status-option selected"
                  : "status-option"
              }>
                <input
                  type="radio"
                  name="availability"
                  value="Available"
                  checked={form.availability === "Available"}
                  onChange={handleChange}
                />
                <span>🟢</span>
                <div>
                  <strong>Available</strong>
                  <small>Ready to share</small>
                </div>
              </label>

              <label className={
                form.availability === "Reserved"
                  ? "status-option selected"
                  : "status-option"
              }>
                <input
                  type="radio"
                  name="availability"
                  value="Reserved"
                  checked={form.availability === "Reserved"}
                  onChange={handleChange}
                />
                <span>🟡</span>
                <div>
                  <strong>Reserved</strong>
                  <small>Already requested</small>
                </div>
              </label>

              <label className={
                form.availability === "Exchanged"
                  ? "status-option selected"
                  : "status-option"
              }>
                <input
                  type="radio"
                  name="availability"
                  value="Exchanged"
                  checked={form.availability === "Exchanged"}
                  onChange={handleChange}
                />
                <span>🔵</span>
                <div>
                  <strong>Exchanged</strong>
                  <small>Already exchanged</small>
                </div>
              </label>

            </div>
          </div>

          {/* Submit */}
          <div className="submit-section">
            <p>💚 Your contribution can make a difference!</p>

            <button type="submit" className="submit-resource">
              Publish Resource <span>→</span>
            </button>
          </div>

        </form>
      </section>

      {/* Bottom Section */}
      <section className="resource-bottom">
        <h2>Small Shares. Big Changes.</h2>
        <p>Be a part of a community that believes in sharing.</p>
        <span>♻️ LIFELOOP – Give What You Don't Need.</span>
      </section>

    </div>
  );
}
