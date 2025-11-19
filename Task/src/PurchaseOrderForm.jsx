import React, { useState } from "react";
import TalentDetails from "./TalentDetails";
import "./purchaseOrder.css";

export default function PurchaseOrderForm() {
  const [formData, setFormData] = useState({
    clientName: "",
    poType: "",
    poNumber: "",
    receivedOn: "",
    receivedFromName: "",
    receivedFromEmail: "",
    poStartDate: "",
    poEndDate: "",
    budget: "",
    currency: "",
  });

  const [talents, setTalents] = useState([
    // start with one empty talent row
    { id: Date.now(), name: "", role: "", fee: "" },
  ]);

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const resetAll = () => {
    setFormData({
      clientName: "",
      poType: "",
      poNumber: "",
      receivedOn: "",
      receivedFromName: "",
      receivedFromEmail: "",
      poStartDate: "",
      poEndDate: "",
      budget: "",
      currency: "",
    });
    setTalents([{ id: Date.now(), name: "", role: "", fee: "" }]);
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation example
    if (!formData.clientName || !formData.poNumber) {
      alert("Please fill required fields.");
      return;
    }

    setSubmitted(true);
  };

  // Format date to readable string (YYYY-MM-DD -> DD MMM YYYY)
  const formatDate = (d) => {
    if (!d) return "-";
    try {
      const dt = new Date(d + "T00:00:00");
      return dt.toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return d;
    }
  };

  return (
    <div className="po-page">
      <div className="po-background" />

      <div className="po-root">
        {!submitted ? (
          <div className="glass-card">
            <h2 className="po-title">Create Purchase Order</h2>

            <form onSubmit={handleSubmit} className="po-form">
              <div className="grid-2">
                <div className="form-group">
                  <label>Client Name</label>
                  <select
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleChange}
                    className="input"
                    required
                  >
                    <option value="">Select client</option>
                    <option value="Client A">Client A</option>
                    <option value="Client B">Client B</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>PO Type</label>
                  <select
                    name="poType"
                    value={formData.poType}
                    onChange={handleChange}
                    className="input"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="Group PO">Group PO</option>
                    <option value="Individual PO">Individual PO</option>
                  </select>
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label>Purchase Order No.</label>
                  <input
                    className="input"
                    name="poNumber"
                    value={formData.poNumber}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Received On</label>
                  <input
                    className="input"
                    type="date"
                    name="receivedOn"
                    value={formData.receivedOn}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label>Received From (Name)</label>
                  <input
                    className="input"
                    name="receivedFromName"
                    value={formData.receivedFromName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Received From (Email)</label>
                  <input
                    className="input"
                    type="email"
                    name="receivedFromEmail"
                    value={formData.receivedFromEmail}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label>PO Start Date</label>
                  <input
                    className="input"
                    type="date"
                    name="poStartDate"
                    value={formData.poStartDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>PO End Date</label>
                  <input
                    className="input"
                    type="date"
                    name="poEndDate"
                    min={formData.poStartDate || ""}
                    value={formData.poEndDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label>Budget</label>
                  <input
                    className="input"
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={(e) =>
                      setFormData((s) => ({ ...s, budget: e.target.value.slice(0, 6) }))
                    }
                    placeholder="e.g. 50000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Currency</label>
                  <select
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    className="input"
                    required
                  >
                    <option value="">Select currency</option>
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
              </div>

              <div className="section-title">Talent Details</div>
              <TalentDetails talents={talents} setTalents={setTalents} poType={formData.poType} />

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  Submit
                </button>
                <button type="button" className="btn-ghost" onClick={resetAll}>
                  Reset
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="summary-wrapper">
            <div className="summary-card">
              <div className="summary-head">
                <h2>Purchase Order Summary</h2>
                <div className="summary-mini">Read-only view</div>
              </div>

              <div className="summary-grid">
                <div className="summary-row">
                  <div className="k">Client</div>
                  <div className="v">{formData.clientName || "-"}</div>
                </div>
                <div className="summary-row">
                  <div className="k">PO Type</div>
                  <div className="v">{formData.poType || "-"}</div>
                </div>
                <div className="summary-row">
                  <div className="k">PO Number</div>
                  <div className="v">{formData.poNumber || "-"}</div>
                </div>

                <div className="summary-row">
                  <div className="k">Received On</div>
                  <div className="v">{formatDate(formData.receivedOn)}</div>
                </div>

                <div className="summary-row">
                  <div className="k">Received From</div>
                  <div className="v">
                    {formData.receivedFromName || "-"}
                    {formData.receivedFromEmail ? ` (${formData.receivedFromEmail})` : ""}
                  </div>
                </div>

                <div className="summary-row">
                  <div className="k">PO Dates</div>
                  <div className="v">
                    {formatDate(formData.poStartDate)} — {formatDate(formData.poEndDate)}
                  </div>
                </div>

                <div className="summary-row">
                  <div className="k">Budget</div>
                  <div className="v">
                    {formData.budget ? `${formData.budget} ${formData.currency || ""}` : "-"}
                  </div>
                </div>

                <div className="summary-divider" />

                <div className="summary-subhead">Talents</div>
                {talents && talents.length ? (
                  <div className="talent-list">
                    {talents.map((t, i) => (
                      <div key={t.id} className="talent-item">
                        <div className="talent-left">
                          <div className="talent-name">{t.name || `Talent ${i + 1}`}</div>
                          <div className="talent-role">{t.role || "-"}</div>
                        </div>
                        <div className="talent-fee">{t.fee ? `${t.fee} ${formData.currency || ""}` : "-"}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="muted">No talents added</div>
                )}
              </div>

              <div className="summary-actions">
                <button onClick={() => setSubmitted(false)} className="btn-outline">
                  Back to Edit
                </button>
                <button onClick={resetAll} className="btn-primary">
                  Create New
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
