import { useEffect, useState } from "react";
import { Edit2, Plus, Trash2, Wrench, X } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { getProducts } from "../api/products";
import {
  getServices,
  createService,
  updateService,
  deleteService,
} from "../api/services";

const EMPTY_FORM = {
  product_id: "",
  service_date: "",
  service_center: "",
  description: "",
  cost: "",
  notes: "",
};

export default function Services() {
  const [services, setServices] = useState([]);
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
      const [sData, pData] = await Promise.all([getServices(), getProducts()]);
      setServices(sData.services || []);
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

  const openEdit = (s) => {
    setEditingId(s.id);
    setForm({
      product_id: s.product_id,
      service_date: s.service_date ? s.service_date.split("T")[0] : "",
      service_center: s.service_center || "",
      description: s.description || "",
      cost: s.cost ?? "",
      notes: s.notes || "",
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
        await updateService(editingId, form);
      } else {
        await createService(form);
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
    if (!window.confirm("Delete this service record?")) return;
    try {
      await deleteService(id);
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
                Service &amp; Repairs
              </h1>
              <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
                Log maintenance visits and track repair costs.
              </p>
            </div>
            <Button onClick={openCreate} disabled={products.length === 0}>
              <Plus className="h-4 w-4" />
              <span>Log Service</span>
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
                  {editingId ? "Edit Service Record" : "Log Service Record"}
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
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <Input
                  id="service_date"
                  type="date"
                  label="Service Date *"
                  value={form.service_date}
                  onChange={(e) =>
                    setForm({ ...form, service_date: e.target.value })
                  }
                  required
                />
                <Input
                  id="service_center"
                  label="Service Center *"
                  value={form.service_center}
                  onChange={(e) =>
                    setForm({ ...form, service_center: e.target.value })
                  }
                  required
                />
                <Input
                  id="cost"
                  type="number"
                  step="0.01"
                  label="Cost"
                  value={form.cost}
                  onChange={(e) => setForm({ ...form, cost: e.target.value })}
                />
                <div className="sm:col-span-2">
                  <Input
                    id="description"
                    label="Description *"
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    required
                  />
                </div>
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
            <p className="text-xs text-[#6B7280]">Loading service records...</p>
          ) : services.length === 0 ? (
            <Card className="py-10 text-center">
              <Wrench className="mx-auto h-8 w-8 text-[#6B7280]" />
              <p className="mt-2 text-sm font-semibold text-[#101827]">
                No service records yet
              </p>
            </Card>
          ) : (
            <div className="space-y-3">
              {services.map((s) => (
                <Card
                  key={s.id}
                  className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D9DEDA] bg-[#F1F3F1] text-[#0F6B68]">
                      <Wrench className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#101827]">
                        {s.product_name}
                      </p>
                      <p className="text-xs text-[#4B5563]">{s.description}</p>
                      <p className="mt-0.5 text-[11px] text-[#6B7280]">
                        {s.service_center} •{" "}
                        {new Date(s.service_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-[#101827]">
                      ${Number(s.cost || 0).toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => openEdit(s)}
                      className="text-xs font-medium text-[#0F6B68] cursor-pointer"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(s.id)}
                      className="text-xs font-medium text-[#B42318] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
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
