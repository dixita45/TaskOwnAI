import React from "react";

/**
 * Props:
 * - talents: array of talent objects [{id, name, role, fee}]
 * - setTalents: setter function
 * - poType: string (optional) - can be used to show/hide fields based on type
 */
export default function TalentDetails({ talents, setTalents, poType }) {
  const updateTalent = (id, key, value) => {
    setTalents((prev) => prev.map((t) => (t.id === id ? { ...t, [key]: value } : t)));
  };

  const addTalent = () => {
    setTalents((prev) => [...prev, { id: Date.now() + Math.random(), name: "", role: "", fee: "" }]);
  };

  const removeTalent = (id) => {
    setTalents((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="talent-card">
      <div className="talent-header">
        <div>
          <strong>Talents</strong>
          <div className="muted small">Add the talent(s) for this PO</div>
        </div>

        <div>
          <button type="button" className="btn-add" onClick={addTalent}>
            + Add
          </button>
        </div>
      </div>

      <div className="talent-list-edit">
        {talents.map((t, idx) => (
          <div key={t.id} className="talent-row">
            <div className="talent-col">
              <label className="tiny">Name</label>
              <input
                className="input"
                value={t.name}
                onChange={(e) => updateTalent(t.id, "name", e.target.value)}
                placeholder={`Talent ${idx + 1} name`}
              />
            </div>

            <div className="talent-col">
              <label className="tiny">Role</label>
              <input
                className="input"
                value={t.role}
                onChange={(e) => updateTalent(t.id, "role", e.target.value)}
                placeholder="Role / designation"
              />
            </div>

            <div className="talent-col small-col">
              <label className="tiny">Fee</label>
              <input
                className="input"
                type="number"
                value={t.fee}
                onChange={(e) => updateTalent(t.id, "fee", e.target.value)}
                placeholder="0"
              />
            </div>

            <div className="talent-col actions-col">
              <button className="btn-remove" type="button" onClick={() => removeTalent(t.id)}>
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
