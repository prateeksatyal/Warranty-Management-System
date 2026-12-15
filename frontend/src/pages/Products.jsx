import { useEffect, useState } from "react";
import { Edit2, Package, Plus, Trash2, X } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/products";

const EMPTY_FORM = {
  name: "",
  brand: "",
  model: "",
  serial_number: "",
  purchase_date: "",
  purchase_price: "",
  notes: "",
};

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data.products || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    setError("");
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name || "",
      brand: p.brand || "",
      model: p.model || "",
      serial_number: p.serial_number || "",
      purchase_date: p.purchase_date ? p.purchase_date.split("T")[0] : "",
      purchase_price: p.purchase_price ?? "",
      notes: p.notes || "",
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
        await updateProduct(editingId, form);
      } else {
        await createProduct(form);
      }
      setShowForm(false);
      setForm(EMPTY_FORM);
      setEditingId(null);
      await loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      (p.serial_number || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="py-8 sm:py-10">
        <Container className="space-y-6">
          <div className="flex flex-col gap-4 border-b border-[#D9DEDA] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#101827]">
                Products
              </h1>
              <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
                Manage your registered devices and equipment.
              </p>
            </div>
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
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
                  {editingId ? "Edit Product" : "Add New Product"}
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
                <Input
                  id="name"
                  label="Product Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <Input
                  id="brand"
                  label="Brand *"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  required
                />
                <Input
                  id="model"
                  label="Model"
                  value={form.model}
                  onChange={(e) => setForm({ ...form, model: e.target.value })}
                />
                <Input
                  id="serial_number"
                  label="Serial Number"
                  value={form.serial_number}
                  onChange={(e) =>
                    setForm({ ...form, serial_number: e.target.value })
                  }
                />
                <Input
                  id="purchase_date"
                  type="date"
                  label="Purchase Date *"
                  value={form.purchase_date}
                  onChange={(e) =>
                    setForm({ ...form, purchase_date: e.target.value })
                  }
                  required
                />
                <Input
                  id="purchase_price"
                  type="number"
                  step="0.01"
                  label="Purchase Price"
                  value={form.purchase_price}
                  onChange={(e) =>
                    setForm({ ...form, purchase_price: e.target.value })
                  }
                />
                <div className="sm:col-span-2 flex justify-end gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={saving}>
                    {saving
                      ? "Saving..."
                      : editingId
                      ? "Update Product"
                      : "Save Product"}
                  </Button>
                </div>
              </form>
            </Card>
          )}

          <div className="max-w-sm">
            <Input
              id="search"
              placeholder="Search by name, brand, or serial..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <p className="text-xs text-[#6B7280]">Loading products...</p>
          ) : filtered.length === 0 ? (
            <Card className="py-10 text-center">
              <Package className="mx-auto h-8 w-8 text-[#6B7280]" />
              <p className="mt-2 text-sm font-semibold text-[#101827]">
                No products found
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Click &quot;Add Product&quot; to register your first device.
              </p>
            </Card>
          ) : (
            <div className="overflow-hidden rounded-lg border border-[#D9DEDA] bg-white">
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#D9DEDA] bg-[#F1F3F1] text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Brand / Model</th>
                      <th className="px-4 py-3">Serial Number</th>
                      <th className="px-4 py-3">Purchase Date</th>
                      <th className="px-4 py-3">Price</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D9DEDA]">
                    {filtered.map((p) => (
                      <tr key={p.id} className="hover:bg-[#F7F7F4]">
                        <td className="px-4 py-3 font-semibold text-[#101827]">
                          {p.name}
                        </td>
                        <td className="px-4 py-3 text-[#4B5563]">
                          {p.brand} {p.model ? `• ${p.model}` : ""}
                        </td>
                        <td className="px-4 py-3 font-mono text-[#6B7280]">
                          {p.serial_number || "—"}
                        </td>
                        <td className="px-4 py-3 text-[#4B5563]">
                          {p.purchase_date
                            ? new Date(p.purchase_date).toLocaleDateString()
                            : "—"}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#101827]">
                          ${Number(p.purchase_price || 0).toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEdit(p)}
                              className="rounded p-1 text-[#4B5563] hover:bg-[#F1F3F1] hover:text-[#0F6B68] cursor-pointer"
                              title="Edit"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(p.id)}
                              className="rounded p-1 text-[#6B7280] hover:bg-[#FDECEC] hover:text-[#B42318] cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="block md:hidden divide-y divide-[#D9DEDA]">
                {filtered.map((p) => (
                  <div key={p.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-bold text-[#101827]">{p.name}</p>
                        <p className="text-xs text-[#6B7280]">
                          {p.brand} {p.model ? `• ${p.model}` : ""}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#101827]">
                        ${Number(p.purchase_price || 0).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="text-xs font-medium text-[#0F6B68]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="text-xs font-medium text-[#B42318]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </div>
    </Layout>
  );
}
