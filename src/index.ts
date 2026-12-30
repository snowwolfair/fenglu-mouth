import { Context } from "koishi";
import { registerCommand } from "./command";
import { Config } from "./config";
import { usage } from "./usage";

export { Config, usage };

export const name = "fenglu-mouth";

export const inject = {
  required: ["database"],
  optional: ["adapter-onebot"],
};

export function apply(ctx: Context, config) {
  registerCommand(ctx, config);
}
