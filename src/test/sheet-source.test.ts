import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchDealsFromSheet, parseSheetDate } from "@/lib/google-sheets";

afterEach(() => vi.unstubAllGlobals());

describe("nova planilha de ofertas", () => {
  it("busca a planilha enviada e preserva seu preço e link de afiliado", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(`google.visualization.Query.setResponse(${JSON.stringify({
      status: "ok", table: { rows: [{ c: [
        { v: "58217601055" },
        { v: "Parafusadeira Furadeira 1X Bateria 25V Nakasaki" },
        { v: "95,99" },
        { v: "https://s.shopee.com.br/6VPUFRFYEF" },
        { v: "https://cf.shopee.com.br/file/produto" },
        { v: "16/11/2026" },
      ] }] },
    })});`));
    vi.stubGlobal("fetch", fetchMock);
    const deals = await fetchDealsFromSheet();
    expect(fetchMock.mock.calls[0][0]).toContain("/1YInsllX0CO5l8th1XGGyKnAL-kxXl0IEM6zU3sZ9W40/gviz/tq?");
    expect(deals[0].preco).toBe("95,99");
    expect(deals[0].link).toBe("https://s.shopee.com.br/6VPUFRFYEF");
    expect(deals[0].data).toBe("2026-11-16T12:00:00.000Z");
  });

  it("interpreta dia e mês brasileiros sem invertê-los", () => {
    expect(parseSheetDate("05/12/2026", new Date("2026-01-01"))).toBe("2026-12-05T12:00:00.000Z");
  });

  it("retorna erro quando a planilha falha em vez de inventar ofertas", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("indisponível", { status: 403 })));
    await expect(fetchDealsFromSheet()).rejects.toThrow("403");
  });
});