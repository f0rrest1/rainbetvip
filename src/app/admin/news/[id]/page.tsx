"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  doc,
  getDoc,
  updateDoc,
  Timestamp,
} from "firebase/firestore";
import { getDbInstance } from "@/lib/firebase";
import { NewsFormData, NewsItem } from "@/types/news";

const MDEditor = dynamic(
  () => import("@uiw/react-md-editor").then((mod) => mod.default),
  { ssr: false }
);

export default function EditNewsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const router = useRouter();
  const [formData, setFormData] = useState<NewsFormData>({
    title: "",
    slug: "",
    content: "",
    author: "",
    published: false,
    isPriority: false,
    excerpt: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSlug = useMemo(
    () => (title: string) =>
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
    []
  );

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      try {
        const snap = await getDoc(doc(getDbInstance(), "news", id));
        if (!snap.exists()) {
          setError("News item not found");
          return;
        }
        const data = snap.data() as NewsItem;
        setFormData({
          title: data.title,
          slug: data.slug || generateSlug(data.title),
          content: data.content,
          author: data.author,
          published: data.published,
          isPriority: data.isPriority,
          excerpt: data.excerpt || "",
        });
      } catch (e) {
        console.error("Error loading news item", e);
        setError("Failed to load news item");
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, [generateSlug, id]);

  const handleTitleChange = (title: string) => {
    setFormData((prev) => ({
      ...prev,
      title,
      slug:
        !prev.slug || prev.slug === generateSlug(prev.title)
          ? generateSlug(title)
          : prev.slug,
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);

    try {
      if (!id) {
        throw new Error("Missing article id");
      }
      await updateDoc(doc(getDbInstance(), "news", id), {
        ...formData,
        updatedAt: Timestamp.now(),
      });
      router.push("/admin/panel");
    } catch (err) {
      console.error("Error saving news item", err);
      setError(
        err instanceof Error ? err.message : "Failed to save news item"
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (!id) {
    return (
      <div className="min-h-screen bg-[--background] text-white flex flex-col items-center justify-center gap-4">
        <p className="text-red-400">Missing article id</p>
        <button
          onClick={() => router.push("/admin/panel")}
          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/15 transition"
        >
          Back to Admin Panel
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[--background] text-white flex items-center justify-center">
        <p className="text-white/70">Loading article...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[--background] text-white flex flex-col items-center justify-center gap-4">
        <p className="text-red-400">{error}</p>
        <button
          onClick={() => router.push("/admin/panel")}
          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/15 transition"
        >
          Back to Admin Panel
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[--background] text-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-white/50 mb-1">
              Edit news article
            </p>
            <h1 className="text-3xl font-semibold">{formData.title || "Untitled"}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.push("/admin/panel")}
              className="px-4 py-2 text-sm bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition"
            >
              Back to panel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="px-4 py-2 text-sm bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg font-medium transition disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="Enter news title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              URL Slug
              <span className="text-xs text-white/60 ml-2">
                (will be used in the URL: /news/{formData.slug || "your-slug"})
              </span>
            </label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  slug: e.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9-]/g, "-")
                    .replace(/-+/g, "-")
                    .replace(/(^-|-$)/g, ""),
                })
              }
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="url-friendly-slug"
              pattern="^[a-z0-9-]+$"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Author
            </label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) =>
                setFormData({ ...formData, author: e.target.value })
              }
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="Enter author name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Excerpt (Optional)
            </label>
            <textarea
              value={formData.excerpt}
              onChange={(e) =>
                setFormData({ ...formData, excerpt: e.target.value })
              }
              rows={2}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all resize-none"
              placeholder="Brief excerpt or summary..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Content
            </label>
            <div className="mb-2 p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <p className="text-xs text-cyan-300 font-medium mb-1">💡 Image Size Control:</p>
              <p className="text-xs text-white/70">
                Control image sizes using alt text keywords:
                <code className="mx-1 px-1 bg-white/10 rounded">![small](url)</code>
                <code className="mx-1 px-1 bg-white/10 rounded">![medium](url)</code>
                <code className="mx-1 px-1 bg-white/10 rounded">![large](url)</code>
                <code className="mx-1 px-1 bg-white/10 rounded">![full](url)</code>
                <code className="mx-1 px-1 bg-white/10 rounded">![inline](url)</code>
              </p>
            </div>
            <div className="prose-content">
              <MDEditor
                value={formData.content}
                onChange={(value) =>
                  setFormData({ ...formData, content: value || "" })
                }
                preview="edit"
                hideToolbar={false}
                visibleDragbar={false}
                textareaProps={{
                  placeholder: "Enter your content using Markdown...",
                  style: {
                    fontSize: 14,
                    lineHeight: 1.5,
                    fontFamily:
                      'ui-monospace, SFMono-Regular, "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  },
                }}
                height={600}
                data-color-mode="dark"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="published"
                checked={formData.published}
                onChange={(e) =>
                  setFormData({ ...formData, published: e.target.checked })
                }
                className="w-4 h-4 text-cyan-400 bg-white/10 border-white/20 rounded focus:ring-cyan-400 focus:ring-2"
              />
              <label
                htmlFor="published"
                className="ml-2 text-sm text-white/90"
              >
                Publish immediately
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="priority"
                checked={formData.isPriority}
                onChange={(e) =>
                  setFormData({ ...formData, isPriority: e.target.checked })
                }
                className="w-4 h-4 text-cyan-400 bg-white/10 border-white/20 rounded focus:ring-cyan-400 focus:ring-2"
              />
              <label
                htmlFor="priority"
                className="ml-2 text-sm text-white/90 flex items-center gap-1"
              >
                Priority article (appears first)
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSaving ? "Saving..." : "Save changes"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/admin/panel")}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium rounded-lg transition-all duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
