import { Context } from "koishi";
import { fetchCmbPricePerGram, fetchCurrencyToCny } from "./cmbchina";
import { fetchGoldApiPricePerGram } from "./goldapiio";

export { fetchCurrencyToCny } from "./cmbchina";

export async function fetchMetalPricePerGram(ctx: Context, config) {
  if (config.api.source == "goldapi") {
    const price = await fetchGoldApiPricePerGram(
      ctx,
      config.conver.metal,
      config.api.list,
    );
    return price * (await fetchCurrencyToCny(ctx, "美元"));
  }
  return fetchCmbPricePerGram(ctx, config.conver.metal);
}
