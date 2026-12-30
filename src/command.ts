import { Context } from "koishi";
import { fetchCurrencyToCny, fetchMetalPricePerGram } from "./api";
import { CURRENCIES, DYNASTIES } from "./config";
import {
  calcEmolument,
  findDynasty,
  MINGofficial,
  QINGofficial,
} from "./emolument";

export function registerCommand(ctx: Context, config) {
  ctx
    .command("elu [salary:number]", "转换俸禄")
    .option(
      "dynasty",
      "-d <dynasty:string> 临时指定朝代（秦朝/东汉/唐朝/清朝）",
    )
    .option(
      "currency",
      "-c <currency:string> 临时指定货币（人民币/美元/欧元/英镑/日元）",
    )
    .action(async ({ session, options }, salary) => {
      try {
        const dynastyKey = options.dynasty || config.conver.dynasty;
        const dynasty = findDynasty(dynastyKey);
        if (!dynasty) {
          return `未知朝代：${dynastyKey}，可选：${DYNASTIES.join("、")}`;
        }

        const currency = options.currency || config.conver.currency;
        if (!CURRENCIES.includes(currency)) {
          return `未知货币：${currency}，可选：${CURRENCIES.join("、")}`;
        }

        let salaryNum = salary;
        if (salaryNum == null) {
          await session.send("请输入您的工资（/月）：");
          const input = await session.prompt();
          if (!input) return "输入超时。";
          salaryNum = Number(input);
        }
        if (!Number.isFinite(salaryNum) || salaryNum <= 0) {
          return "请输入一个有效的数字。";
        }

        const [pricePerGram, currencyToCny] = await Promise.all([
          fetchMetalPricePerGram(ctx, config),
          fetchCurrencyToCny(ctx, currency),
        ]);

        const emolument = calcEmolument(
          salaryNum,
          currencyToCny,
          dynasty,
          pricePerGram,
        );

        let official: string | undefined;
        if (config.conver.metal == "银") {
          if (dynasty.key == "清朝") {
            official = QINGofficial(Number(emolument));
          } else if (dynasty.key == "明朝") {
            official = MINGofficial(Number(emolument));
          }
        }

        const message = `您在 ${dynasty.key}的 每月俸禄为:  ${emolument} 两 ${config.conver.metal}子`;
        await session.send(
          official ? `${message}\n官至${official}` : message,
        );
      } catch (err) {
        ctx.logger("fenglu-mouth").warn(err);
        return "获取贵金属行情失败，请稍后再试。";
      }
    })
    .alias("查询俸禄");
}
