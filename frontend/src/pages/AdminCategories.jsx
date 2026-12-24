import { useEffect, useState } from "react";
import { Edit2, Plus, Tags, Trash2, X } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../api/categories";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", description: "" });
  const [saving, setSaving] = useState(false);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      setCategories(data.categories || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ name: "", description: "" });
    setShowForm(true);
    setError("");
  };

  const openEdit = (cat) => {
    setEditingId(cat.id);
    setForm({ name: cat.name || "", description: cat.description || "" });
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await updateCategory(editingId, form);
      } else {
        await createCategory(form);
      }
      setShowForm(false);
      setEditingId(null);
      setForm({ name: "", description: "" });
      await loadCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      await deleteCategory(id);
      await loadCategories();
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
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F6B68]">
                <Tags className="h-4 w-4" />
                <span>Admin RBAC</span>
              </div>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#101827]">
                Category Management
              </h1>
              <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
                Create, edit, and organize product categories.
              </p>
            </div>
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              <span>Add Category</span>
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
                  {editingId ? "Edit Category" : "Add Category"}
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
                  id="cat_name"
                  label="Category Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <Input
                  id="cat_desc"
                  label="Description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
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
            <p className="text-xs text-[#6B7280]">Loading categories...</p>
          ) : categories.length === 0 ? (
            <Card className="py-10 text-center">
              <Tags className="mx-auto h-8 w-8 text-[#6B7280]" />
              <p className="mt-2 text-sm font-semibold text-[#101827]">
                No categories yet
              </p>
            </Card>
          ) : (
            <Card className="overflow-x-auto p-0">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#D9DEDA] bg-[#F1F3F1] text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9DEDA]">
                  {categories.map((c) => (
                    <tr key={c.id} className="hover:bg-[#F7F7F4]">
                      <td className="px-4 py-3 font-semibold text-[#101827]">
                        {c.name}
                      </td>
                      <td className="px-4 py-3 text-[#4B5563]">
                        {c.description || "—"}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEdit(c)}
                            className="text-[#0F6B68] cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(c.id)}
                            className="text-[#B42318] cursor-pointer"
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
            </Card>
          )}
        </Container>
      </div>
    </Layout>
  );
}
