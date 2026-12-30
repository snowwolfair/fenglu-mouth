import { Context } from "koishi";

interface GoldApiResponse {
  price_gram_24k?: number | string;
}

export async function fetchGoldApiPricePerGram(
  ctx: Context,
  metal: string,
  apiList: string[],
) {
  const symbol = metal == "银" ? "XAG" : "XAU";
  for (const key of apiList) {
    if (!key) continue;
    try {
      const data = await ctx.http.get<GoldApiResponse>(
        `https://www.goldapi.io/api/${symbol}/USD`,
        {
          headers: {
            "x-access-token": key,
            "Content-Type": "application/json",
          },
          timeout: 10000,
        },
      );
      const price = Number(data?.price_gram_24k);
      if (Number.isFinite(price) && price > 0) return price;
    } catch (err) {
      ctx.logger("fenglu-mouth").warn(err);
    }
  }
  throw new Error("goldapi.io 获取贵金属行情失败，请检查 API Key 或稍后再试");
}
