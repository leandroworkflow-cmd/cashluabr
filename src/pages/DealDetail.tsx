import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { PriceHistoryChart } from "@/components/PriceHistoryChart";
import { useDeals } from "@/hooks/useDeals";
import { useDealContent, usePriceHistory } from "@/hooks/useDealContent";
import { ExternalLink, ArrowLeft, MessageCircle, ThumbsUp, ThumbsDown, Share2, Tag, Calendar, Store } from "lucide-react";
import { shortenUrl } from "@/lib/shorten";
import { findSimilarDeals } from "@/lib/similarity";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { guiasContent } from "@/lib/guias-content";
import {
  CATEGORY_HUBS,
  detectBrand,
  brandSlug,
  detectStore,
  parsePrecoNumber,
} from "@/lib/seo-taxonomy";

// Associa cada categoria a um guia realmente existente e relevante
// (conteúdo próprio, escrito por nós — não gerado a partir da planilha).
const CATEGORY_GUIA_SLUG: Record<string, string> = {
  Eletrônicos: "melhores-epocas-para-comprar-eletronicos",
  Games: "melhores-epocas-para-comprar-eletronicos",
  Moda: "como-acertar-tamanho-roupas-calcados-online",
  Casa: "vale-a-pena-comprar-eletroportateis-na-promocao",
};
const DEFAULT_GUIA_SLUG = "como-saber-se-uma-oferta-e-boa";

interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}


const DealDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [search, setSearch] = useState("");
  const { data: deals, isLoading } = useDeals();

  // Find deal by slug first, fallback to extracting ID from the end of the slug
  const deal = deals?.find((d) => d.slug === slug) ||
    (() => {
      const lastSegment = slug?.split("-").pop();
      return lastSegment ? deals?.find((d) => d.id === lastSegment) : undefined;
    })();

  const dealId = deal?.id || slug?.split("-").pop() || slug || "unknown";
  const storageKey = `deal-engagement-${dealId}`;
  // Curtir/descurtir e comentários refletem apenas a interação real deste
  // visitante (guardada localmente). Não somamos nenhum número de base
  // fabricado — antes o "grau" da oferta e a contagem de comentários
  // partiam de valores sorteados aleatoriamente, o que é conteúdo enganoso.
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [authorName, setAuthorName] = useState("");
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    if (!dealId) return;
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const data = JSON.parse(raw);
        setVote(data.vote ?? null);
        setComments(data.comments ?? []);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dealId]);

  const persist = (next: { vote?: "up" | "down" | null; comments?: Comment[] }) => {
    const merged = {
      vote: next.vote !== undefined ? next.vote : vote,
      comments: next.comments !== undefined ? next.comments : comments,
    };
    localStorage.setItem(storageKey, JSON.stringify(merged));
  };

  const handleVote = (type: "up" | "down") => {
    const newVote = vote === type ? null : type;
    setVote(newVote);
    persist({ vote: newVote });
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !authorName.trim()) {
      toast.error("Preencha seu nome e comentário");
      return;
    }
    const newComment: Comment = {
      id: crypto.randomUUID(),
      author: authorName.trim(),
      text: commentText.trim(),
      date: new Date().toLocaleString("pt-BR"),
    };
    const next = [newComment, ...comments];
    setComments(next);
    setCommentText("");
    persist({ comments: next });
    toast.success("Comentário publicado!");
  };

  const totalComments = comments.length;

  const brand = deal ? detectBrand(deal.titulo) : null;
  const store = deal ? detectStore(deal.link) : null;
  const categoryHub = deal
    ? CATEGORY_HUBS.find((h) => h.match(deal))
    : undefined;

  const { data: aiContent, isFetched: contentFetched } = useDealContent({
    slug: deal?.slug,
    dealId: deal?.id,
    titulo: deal?.titulo,
    preco: deal?.preco,
    categoria: categoryHub?.name || deal?.categoria,
    loja: store?.name || deal?.loja,
  });
  const { data: pricePoints } = usePriceHistory(deal?.id);

  const relatedGuia = guiasContent.find(
    (g) => g.slug === (CATEGORY_GUIA_SLUG[deal?.categoria || ""] || DEFAULT_GUIA_SLUG)
  );

  // Produtos parecidos de verdade: mesma marca, mesmo tipo de produto,
  // palavras em comum no título e preço na mesma faixa.
  const relatedDeals = findSimilarDeals(deal ?? ({} as any), deals || [], 4);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="min-h-screen flex flex-col">
        <SEO title="Oferta não encontrada | CashLua" description="Esta oferta não está mais disponível." path={`/oferta/${slug}`} noindex />
        <Header search={search} onSearchChange={setSearch} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-3">
            <h1 className="text-xl font-heading font-bold text-foreground">Oferta não encontrada</h1>
            <Link to="/" className="text-primary hover:underline text-sm">
              Voltar ao feed
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const crumbs = [
    ...(categoryHub
      ? [{ name: categoryHub.name, path: `/categoria/${categoryHub.slug}` }]
      : [{ name: "Categorias", path: "/categorias" }]),
    { name: deal.titulo },
  ];

  const priceNumber = parsePrecoNumber(deal.preco);

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: deal.titulo,
      image: deal.imagem,
      description: aiContent?.meta_description || undefined,
      ...(brand ? { brand: { "@type": "Brand", name: brand } } : {}),
      offers: {
        "@type": "Offer",
        price: priceNumber || deal.preco,
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: deal.link,
        seller: {
          "@type": "Organization",
          name: store?.name || deal.loja || "Loja",
        },
      },
    },
    breadcrumbJsonLd(crumbs),
  ];

  if (aiContent?.faq?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: aiContent.faq.map((f) => ({
        "@type": "Question",
        name: f.pergunta,
        acceptedAnswer: { "@type": "Answer", text: f.resposta },
      })),
    });
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title={aiContent?.seo_title || `${deal.titulo} - R$ ${deal.preco} | CashLua`}
        description={
          aiContent?.meta_description ||
          `${deal.titulo} por R$ ${deal.preco} na ${store?.name || deal.loja || "loja"}. Veja análise, histórico de preço e onde comprar no CashLua.`
        }
        path={`/oferta/${deal.slug}`}
        image={deal.imagem || undefined}
        type="product"
        jsonLd={jsonLd}
        noindex={contentFetched && !aiContent?.body}
      />
      <Header search={search} onSearchChange={setSearch} />


      <main className="flex-1">
        <div className="container py-6 max-w-3xl">
          <Breadcrumbs items={crumbs} />

          <Link
            to="/"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar
          </Link>


          <article className="bg-card rounded-lg border border-border overflow-hidden">
            {/* Image */}
            {deal.imagem && (
              <div className="bg-secondary/30 flex items-center justify-center p-6 max-h-80">
                <img
                  src={deal.imagem}
                  alt={`${deal.titulo} em promoção${store ? ` na ${store.name}` : ""}`}
                  className="max-h-64 object-contain"
                  width={320}
                  height={256}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            )}

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                {store ? (
                  <Link
                    to={`/loja/${store.slug}`}
                    className="inline-flex items-center gap-1 bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full font-medium hover:brightness-95"
                  >
                    <Store className="h-3.5 w-3.5" /> {store.name}
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full font-medium">
                    <Store className="h-3.5 w-3.5" /> {deal.loja || "Loja"}
                  </span>
                )}
                {categoryHub && (
                  <Link
                    to={`/categoria/${categoryHub.slug}`}
                    className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium hover:bg-primary/20"
                  >
                    <Tag className="h-3.5 w-3.5" /> {categoryHub.name}
                  </Link>
                )}
                {brand && (
                  <Link
                    to={`/marca/${brandSlug(brand)}`}
                    className="inline-flex items-center gap-1 bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full font-medium hover:brightness-95"
                  >
                    {brand}
                  </Link>
                )}
                <span className="inline-flex items-center gap-1 text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" /> {deal.data}
                </span>
              </div>


              <h1 className="text-xl sm:text-2xl font-heading font-bold text-foreground leading-snug">
                {deal.titulo}
              </h1>

              <div className="flex items-center gap-4">
                <span className="text-3xl font-heading font-extrabold text-foreground">
                  R$ {deal.preco}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={deal.link}
                  target="_blank"
                  rel="noopener noreferrer sponsored nofollow"
                  className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground font-heading font-bold px-6 py-3 rounded-lg hover:brightness-110 transition-all shadow-sm"
                >
                  Ir para a loja <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={async () => {
                    const short = await shortenUrl(deal.link, {
                      title: deal.titulo,
                      image: deal.imagem,
                      price: deal.preco,
                      pageUrl: `/oferta/${deal.slug || deal.id}`,
                    });
                    const text = `🔥 Olha essa oferta: ${deal.titulo} por R$ ${deal.preco}! 👉 ${short}`;
                    window.open(
                      `https://wa.me/?text=${encodeURIComponent(text)}`,
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                  className="inline-flex items-center gap-1.5 text-white px-4 py-3 rounded-lg hover:brightness-110 transition-all text-sm font-bold"
                  style={{ backgroundColor: '#25D366' }}
                >
                  <Share2 className="h-4 w-4" /> Compartilhar no WhatsApp
                </button>
              </div>

              {/* Votes */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <button
                  onClick={() => handleVote("up")}
                  className={`flex items-center gap-1 transition-colors ${
                    vote === "up" ? "text-success font-bold" : "text-muted-foreground hover:text-success"
                  }`}
                >
                  <ThumbsUp className="h-5 w-5" /> Curtir
                </button>
                <button
                  onClick={() => handleVote("down")}
                  className={`flex items-center gap-1 transition-colors ${
                    vote === "down" ? "text-destructive font-bold" : "text-muted-foreground hover:text-destructive"
                  }`}
                >
                  <ThumbsDown className="h-5 w-5" /> Não curtir
                </button>
              </div>
            </div>
          </article>

          {/* Análise original desta oferta (conteúdo exclusivo gerado para esta página) */}
          {aiContent?.body && (
            <section className="mt-6 rounded-lg border border-border bg-card p-6">
              <h2 className="font-heading font-bold text-foreground mb-3">
                Vale a pena? Nossa análise desta oferta
              </h2>
              <div className="space-y-3 text-sm text-foreground/90 leading-relaxed">
                {aiContent.body
                  .split(/\n{1,}/)
                  .map((p) => p.trim())
                  .filter(Boolean)
                  .map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Texto editorial produzido pelo CashLua com apoio de inteligência
                artificial e baseado nas informações públicas do anúncio. Confira sempre
                a descrição oficial na loja antes de comprar.
              </p>
            </section>
          )}

          {/* Histórico de preço */}
          {pricePoints && pricePoints.length > 0 && (
            <PriceHistoryChart points={pricePoints} currentPrice={priceNumber} />
          )}

          {/* FAQ desta oferta */}
          {aiContent?.faq && aiContent.faq.length > 0 && (
            <section className="mt-6 rounded-lg border border-border bg-card p-6">
              <h2 className="font-heading font-bold text-foreground mb-4">
                Perguntas frequentes sobre esta oferta
              </h2>
              <div className="space-y-4">
                {aiContent.faq.map((f) => (
                  <div key={f.pergunta}>
                    <h3 className="text-sm font-heading font-bold text-foreground">
                      {f.pergunta}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {f.resposta}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}



          {/* Guia relacionado - conteúdo próprio, real */}
          {relatedGuia && (
            <section className="mt-6 rounded-lg border border-border bg-card p-6">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                Antes de comprar, vale ler
              </p>
              <Link
                to={`/guias/${relatedGuia.slug}`}
                className="font-heading font-bold text-foreground hover:text-primary transition-colors"
              >
                {relatedGuia.title}
              </Link>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                {relatedGuia.excerpt}
              </p>
            </section>
          )}

          {/* Ofertas relacionadas - produtos parecidos de verdade */}
          {relatedDeals.length > 0 && (
            <section className="mt-6">
              <h2 className="font-heading font-bold text-foreground mb-1">
                Produtos parecidos
              </h2>
              <p className="text-xs text-muted-foreground mb-3">
                Mesma marca ou mesmo tipo de produto, com preço na mesma faixa.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedDeals.map((d) => (
                  <Link
                    key={d.id}
                    to={`/oferta/${d.slug}`}
                    className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 hover:border-primary/50 transition-colors"
                  >
                    {d.imagem ? (
                      <img
                        src={d.imagem}
                        alt={d.titulo}
                        className="w-14 h-14 object-contain flex-shrink-0"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-14 h-14 bg-muted rounded flex-shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground line-clamp-2">{d.titulo}</p>
                      <p className="text-sm font-heading font-bold text-primary">R$ {d.preco}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Comments section */}
          <section className="mt-6 bg-card rounded-lg border border-border p-6">
            <h2 className="font-heading font-bold text-foreground flex items-center gap-2">
              <MessageCircle className="h-5 w-5" /> Comentários ({totalComments})
            </h2>

            <form onSubmit={handleAddComment} className="mt-4 space-y-3">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Seu nome"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                maxLength={40}
              />
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Escreva um comentário sobre esta oferta..."
                rows={3}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                maxLength={500}
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground font-heading font-bold text-sm px-4 py-2 rounded-lg hover:brightness-110 transition-all"
              >
                Publicar comentário
              </button>
            </form>

            <div className="mt-6 space-y-4">
              {comments.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Seja o primeiro a comentar sobre esta oferta!
                </p>
              ) : (
                comments.map((c) => (
                  <div key={c.id} className="border-t border-border pt-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-heading font-bold text-sm text-foreground">{c.author}</span>
                      <span className="text-xs text-muted-foreground">{c.date}</span>
                    </div>
                    <p className="text-sm text-foreground/90 whitespace-pre-wrap">{c.text}</p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DealDetail;
