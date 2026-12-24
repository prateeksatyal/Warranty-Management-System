import { useEffect, useState } from "react";
import { ExternalLink, FileText, Trash2, Upload } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { BACKEND_ORIGIN } from "../api/client";
import { getProducts } from "../api/products";
import { getDocuments, uploadDocument, deleteDocument } from "../api/documents";

export default function Documents() {
  const [documents, setDocuments] = useState([]);
  const [products, setProducts] = useState([]);
  const [file, setFile] = useState(null);
  const [productId, setProductId] = useState("");
  const [docType, setDocType] = useState("receipt");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const [dData, pData] = await Promise.all([getDocuments(), getProducts()]);
      setDocuments(dData.documents || []);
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

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a file to upload.");
      return;
    }
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("doc_type", docType);
      if (productId) formData.append("product_id", productId);

      await uploadDocument(formData);
      setFile(null);
      e.target.reset();
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this document?")) return;
    try {
      await deleteDocument(id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout>
      <div className="py-8 sm:py-10">
        <Container className="space-y-6">
          <div className="border-b border-[#D9DEDA] pb-4">
            <h1 className="text-2xl font-bold tracking-tight text-[#101827]">
              Documents &amp; Receipts
            </h1>
            <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
              Upload and manage purchase receipts and warranty certificates.
            </p>
          </div>

          {error && (
            <div className="rounded-md border border-[#B42318]/30 bg-[#FDECEC] p-3 text-xs text-[#B42318]">
              {error}
            </div>
          )}

          <Card>
            <form
              onSubmit={handleUpload}
              className="grid grid-cols-1 items-end gap-4 sm:grid-cols-4"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111827]">
                  File (JPG, PNG, PDF) *
                </label>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.pdf"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="block w-full text-xs text-[#4B5563] file:mr-2 file:rounded-md file:border file:border-[#D9DEDA] file:bg-[#F1F3F1] file:px-3 file:py-1.5 file:text-xs file:font-semibold"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111827]">
                  Document Type
                </label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full rounded-md border border-[#D9DEDA] bg-white px-3 py-2 text-xs text-[#111827]"
                >
                  <option value="receipt">Purchase Receipt</option>
                  <option value="warranty">Warranty Certificate</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#111827]">
                  Linked Product (Optional)
                </label>
                <select
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full rounded-md border border-[#D9DEDA] bg-white px-3 py-2 text-xs text-[#111827]"
                >
                  <option value="">None</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <Button type="submit" disabled={uploading}>
                <Upload className="h-4 w-4" />
                <span>{uploading ? "Uploading..." : "Upload File"}</span>
              </Button>
            </form>
          </Card>

          {loading ? (
            <p className="text-xs text-[#6B7280]">Loading documents...</p>
          ) : documents.length === 0 ? (
            <Card className="py-10 text-center">
              <FileText className="mx-auto h-8 w-8 text-[#6B7280]" />
              <p className="mt-2 text-sm font-semibold text-[#101827]">
                No documents uploaded yet
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {documents.map((d) => (
                <Card key={d.id} className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md border border-[#D9DEDA] bg-[#F1F3F1] text-[#0F6B68]">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#101827]">
                        {d.file_name}
                      </p>
                      <p className="text-xs text-[#6B7280]">
                        {d.doc_type} {d.product_name ? `• ${d.product_name}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`${BACKEND_ORIGIN}${d.file_path}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0F6B68] hover:underline"
                      title="Open file"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDelete(d.id)}
                      className="text-[#B42318] cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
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
