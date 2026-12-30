import { Context } from "koishi";

const CMB_GOLD_RATE_URL = "https://m.cmbchina.com/api/rate/gold";
const CMB_FX_RATE_URL = "https://m.cmbchina.com/api/rate/fx-rate";
const CMB_REQUEST_OPTIONS = {
  headers: {
    "User-Agent": "Mozilla/5.0",
  },
  timeout: 10000,
};

interface CmbGoldRate {
  variety: string;
  curPrice: string;
}

interface CmbGoldResponse {
  returnCode: string;
  errorMsg?: string;
  body?: {
    data?: CmbGoldRate[];
    time?: string;
  };
}

interface CmbFxRate {
  ccyNbr: string;
  rthBid?: string;
  rthOfr?: string;
}

interface CmbFxResponse {
  returnCode: string;
  errorMsg?: string;
  body?: {
    data?: CmbFxRate[];
    time?: string;
  };
}

const currencyCmbName: Record<string, string> = {
  美元: "美元",
  欧元: "欧元",
  英镑: "英镑",
  日元: "日元",
};

export async function fetchCmbPricePerGram(ctx: Context, metal: string) {
  const response = await ctx.http.get<CmbGoldResponse>(
    CMB_GOLD_RATE_URL,
    CMB_REQUEST_OPTIONS,
  );
  if (response?.returnCode !== "SUC0000") {
    throw new Error(
      `招商银行贵金属行情接口返回异常: ${response?.errorMsg || response?.returnCode}`,
    );
  }

  const variety = metal == "银" ? "Ag(T+D)" : "Au99.99";
  const quote = response.body?.data?.find((item) => item.variety == variety);
  if (!quote) {
    throw new Error(`未获取到 ${variety} 行情`);
  }

  const price = Number(quote.curPrice);
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error(`${variety} 当前无可用的实时报价`);
  }

  // Ag(T+D) 报价单位为元/千克，Au99.99 报价单位为元/克
  return metal == "银" ? price / 1000 : price;
}

export async function fetchCurrencyToCny(ctx: Context, currency: string) {
  if (currency == "人民币") return 1;

  const ccyNbr = currencyCmbName[currency];
  if (!ccyNbr) {
    throw new Error(`不支持的货币类型: ${currency}`);
  }

  const response = await ctx.http.get<CmbFxResponse>(
    CMB_FX_RATE_URL,
    CMB_REQUEST_OPTIONS,
  );
  if (response?.returnCode !== "SUC0000") {
    throw new Error(
      `招商银行汇率接口返回异常: ${response?.errorMsg || response?.returnCode}`,
    );
  }

  const rate = response.body?.data?.find((item) => item.ccyNbr == ccyNbr);
  const bid = Number(rate?.rthBid);
  const offer = Number(rate?.rthOfr);
  if (!Number.isFinite(bid) || !Number.isFinite(offer) || bid <= 0 || offer <= 0) {
    throw new Error(`未获取到 ${ccyNbr} 汇率`);
  }

  // 汇率接口报价单位为“每 100 外币兑人民币”，取现汇买入价与卖出价中间价
  return (bid + offer) / 2 / 100;
}
