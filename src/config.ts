import { Schema } from "koishi";

export const DYNASTIES = ["秦朝", "东汉", "唐朝", "明朝", "清朝"];

export const METALS = ["金", "银"];

export const CURRENCIES = ["人民币", "美元", "欧元", "英镑", "日元"];

export const Config: Schema = Schema.intersect([
  Schema.object({
    api: Schema.object({
      source: Schema.union([
        Schema.const("cmb").description("招商银行公开行情接口（无需 API Key）"),
        Schema.const("goldapi").description("goldapi.io（需配置 API Key）"),
      ])
        .role("radio")
        .default("cmb")
        .description("贵金属行情源"),
      list: Schema.array(Schema.string().default("").description("api源key"))
        .default([])
        .description("goldapi.io API key 列表"),
    }).description("贵金属源配置"),
  }),
  Schema.object({
    conver: Schema.object({
      dynasty: Schema.union(DYNASTIES)
        .default(DYNASTIES[3])
        .description(
          "朝代（仅明朝、清朝在银两结算下会计算对应的官职）",
        ),
      metal: Schema.union(METALS).default(METALS[0]).description("金属"),
      currency: Schema.union(CURRENCIES)
        .default(CURRENCIES[0])
        .description("货币"),
    }).description("转化配置"),
  }),
]);
