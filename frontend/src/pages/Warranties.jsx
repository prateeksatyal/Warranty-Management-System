import { useEffect, useState } from "react";
import { Edit2, Plus, Shield, Trash2, X } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { getProducts } from "../api/products";
import {
  getWarranties,
  createWarranty,
  updateWarranty,
  deleteWarranty,
} from "../api/warranties";

const EMPTY_FORM = {
  product_id: "",
  provider: "",
  warranty_type: "Manufacturer Standard",
  start_date: "",
  end_date: "",
  coverage_details: "",
};

export default function Warranties() {
  const [warranties, setWarranties] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [wData, pData] = await Promise.all([getWarranties(), getProducts()]);
      setWarranties(wData.warranties || []);
      setProducts(pData.products || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, product_id: products[0]?.id || "" });
    setShowForm(true);
    setError("");
  };

  const openEdit = (w) => {
    setEditingId(w.id);
    setForm({
      product_id: w.product_id,
      provider: w.provider || "",
      warranty_type: w.warranty_type || "Manufacturer Standard",
      start_date: w.start_date ? w.start_date.split("T")[0] : "",
      end_date: w.end_date ? w.end_date.split("T")[0] : "",
      coverage_details: w.coverage_details || "",
    });
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await updateWarranty(editingId, form);
      } else {
        await createWarranty(form);
      }
      setShowForm(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this warranty?")) return;
    try {
      await deleteWarranty(id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout>
      <div className="py-8 sm:py-10">
        <Container className="space-y-6">
          <div className="flex flex-col gap-4 border-b border-[#D9DEDA] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#101827]">
                Warranties
              </h1>
              <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
                Track warranty coverage periods and expiration status.
              </p>
            </div>
            <Button onClick={openCreate} disabled={products.length === 0}>
              <Plus className="h-4 w-4" />
              <span>Add Warranty</span>
            </Button>
          </div>

          {error && (
            <div className="rounded-md border border-[#B42318]/30 bg-[#FDECEC] p-3 text-xs text-[#B42318]">
              {error}
            </div>
          )}

          {showForm && (
            <Card className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#D9DEDA] pb-3">
                <h2 className="text-sm font-bold text-[#101827]">
                  {editingId ? "Edit Warranty" : "Add Warranty"}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-[#6B7280] hover:text-[#101827] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {!editingId && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#111827]">
                      Product *
                    </label>
                    <select
                      value={form.product_id}
                      onChange={(e) =>
                        setForm({ ...form, product_id: e.target.value })
                      }
                      className="w-full rounded-md border border-[#D9DEDA] bg-white px-3 py-2 text-sm text-[#111827]"
                      required
                    >
                      <option value="">Select product</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.brand})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <Input
                  id="provider"
                  label="Provider *"
                  value={form.provider}
                  onChange={(e) => setForm({ ...form, provider: e.target.value })}
                  required
                />
                <Input
                  id="warranty_type"
                  label="Warranty Type"
                  value={form.warranty_type}
                  onChange={(e) =>
                    setForm({ ...form, warranty_type: e.target.value })
                  }
                />
                <Input
                  id="start_date"
                  type="date"
                  label="Start Date *"
                  value={form.start_date}
                  onChange={(e) =>
                    setForm({ ...form, start_date: e.target.value })
                  }
                  required
                />
                <Input
                  id="end_date"
                  type="date"
                  label="End Date *"
                  value={form.end_date}
                  onChange={(e) => setForm({ ...form, end_date: e.target.value })}
                  required
                />
                <div className="sm:col-span-2 flex justify-end gap-2">
                  <Button variant="secondary" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={saving}>
                    {saving ? "Saving..." : editingId ? "Update" : "Save"}
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {loading ? (
            <p className="text-xs text-[#6B7280]">Loading warranties...</p>
          ) : warranties.length === 0 ? (
            <Card className="py-10 text-center">
              <Shield className="mx-auto h-8 w-8 text-[#6B7280]" />
              <p className="mt-2 text-sm font-semibold text-[#101827]">
                No warranties yet
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Add a product first, then attach a warranty.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {warranties.map((w) => (
                <Card key={w.id} className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-[#0F6B68]" />
                      <span className="text-sm font-bold text-[#101827]">
                        {w.product_name}
                      </span>
                    </div>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                        w.status === "Active"
                          ? "bg-[#EAF6EC] text-[#15803D]"
                          : w.status === "Expiring Soon"
                          ? "bg-[#FFF5DA] text-[#B7791F]"
                          : "bg-[#FDECEC] text-[#B42318]"
                      }`}
                    >
                      {w.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#4B5563]">
                    {w.provider} • {w.warranty_type}
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    Expires: {new Date(w.end_date).toLocaleDateString()} (
                    {w.days_remaining}d left)
                  </p>
                  <div className="flex justify-end gap-2 border-t border-[#F1F3F1] pt-2">
                    <button
                      type="button"
                      onClick={() => openEdit(w)}
                      className="text-xs font-medium text-[#0F6B68] cursor-pointer"
                    >
                      <Edit2 className="inline h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(w.id)}
                      className="text-xs font-medium text-[#B42318] cursor-pointer"
                    >
                      <Trash2 className="inline h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Container>
      </div>
    </Layout>
  );
}
