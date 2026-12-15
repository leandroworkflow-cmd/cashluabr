import { supabase } from "@/integrations/supabase/client";

export interface BlogPost {
  slug: string;
  title: string;
  meta_description: string;
  excerpt: string;
  body: string;
  tags: string[];
  deal_refs: { slug: string; title: string; preco: string }[];
  published_on: string;
  published_at: string;
}

function parseBlogPost(value: unknown): BlogPost | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Record<string, unknown>;
  if (typeof row.slug !== "string" || typeof row.title !== "string") return null;
  const text = (key: string) => typeof row[key] === "string" ? row[key] as string : "";
  const refs: BlogPost["deal_refs"] = [];
  for (const ref of Array.isArray(row.deal_refs) ? row.deal_refs : []) {
    if (!ref || typeof ref !== "object") continue;
    if (typeof ref.slug === "string" && typeof ref.title === "string" && typeof ref.preco === "string") {
      refs.push({ slug: ref.slug, title: ref.title, preco: ref.preco });
    }
  }
  return {
    slug: row.slug, title: row.title,
    meta_description: text("meta_description"), excerpt: text("excerpt"), body: text("body"),
    published_on: text("published_on"), published_at: text("published_at"),
    tags: Array.isArray(row.tags) ? row.tags.filter((tag): tag is string => typeof tag === "string") : [],
    deal_refs: refs,
  };
}

/** Artigos já publicados, do mais novo para o mais antigo. */
export async function fetchBlogPosts(limit = 20): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("published_on", { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data.map(parseBlogPost).filter((post): post is BlogPost => post !== null);
}

export async function fetchBlogPost(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return null;
  return parseBlogPost(data);
}

/**
 * Pede ao sistema do site o artigo do dia. Se ainda não existir, ele é
 * escrito na hora a partir das ofertas reais e guardado para as próximas visitas.
 */
export async function ensureTodayPost(): Promise<BlogPost | null> {
  const { data, error } = await supabase.functions.invoke("blog-post", {
    method: "POST",
  });

  if (error) {
    console.error("blog-post falhou:", error.message);
    return null;
  }
  return parseBlogPost(data);
}
