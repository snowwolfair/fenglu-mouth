# koishi-plugin-fenglu-mouth

[![npm](https://img.shields.io/npm/v/koishi-plugin-fenglu-mouth?style=flat-square)](https://www.npmjs.com/package/koishi-plugin-fenglu-mouth)

一个适用于 QQ onebot 机器人的根据当前银价自动转换工资为俸禄的查询插件

# 起源

<details>
<summary>灵感来源于该梗图 </summary>
<img src="/images/chat.jpg" alt="chart" />
</details>

# 食用方法

- 在群内发送命令 `elu` 或 `查询俸禄`，可带工资参数直接查询（如 `elu 5000`）；不带参数时按提示输入工资即可查询俸禄
- 支持选项临时覆盖配置项（仅对本次查询生效，不修改配置）：
  - `-d, --dynasty <朝代>`：临时指定朝代（秦朝/东汉/唐朝/明朝/清朝）
  - `-c, --currency <货币>`：临时指定货币（人民币/美元/欧元/英镑/日元）
  - 示例：`elu -d 清朝 -c 人民币 5000`
- 行情源可在配置页用单选框切换：
  - 招商银行公开行情接口（默认，无需 API Key）
    - 金价：`https://m.cmbchina.com/api/rate/gold` 中的 `Au99.99`（元/克）
    - 银价：`https://m.cmbchina.com/api/rate/gold` 中的 `Ag(T+D)`（元/千克）
    - 汇率：`https://m.cmbchina.com/api/rate/fx-rate`
  - goldapi.io（需在配置中填写 API Key，key 获取地址：[www.goldapi.io](https://www.goldapi.io/)）
- 更换配置获取在不同朝代的俸禄

# 官职换算口径与参考史料

目前仅 **明朝、清朝** 在银两结算（金属选「银」）时会附带官职品级。秦朝、东汉、唐朝的俸禄主要为粟米、钱谷或钱帛，并非以白银计俸，因此不做官职换算。

- **清朝**：按正俸 + 恩俸（双倍正俸）折算月俸银
  - 参考：[《钦定大清会典》卷十八·俸饷](https://zh.wikisource.org/zh-hans/%E6%AC%BD%E5%AE%9A%E5%A4%A7%E6%B8%85%E6%9C%83%E5%85%B8/%E5%8D%B7%E5%8D%81%E5%85%AB)
- **明朝**：按洪武二十五年月俸米标准，折银采用万历《大明会典》在京文官本色/折色折银口径（年本色米 12 石按 0.65 两/石折算，仅含正俸，不含柴薪银等津贴）
  - 参考：[《大明会典》卷三十九·俸给](https://zh.wikisource.org/zh-hans/%E5%A4%A7%E6%98%8E%E6%9C%83%E5%85%B8/%E5%8D%B7%E4%B9%8B%E4%B8%89%E5%8D%81%E4%B9%9D_%E5%BB%A9%E7%A5%BF%E4%BA%8C_%E4%BF%B8%E7%B5%A6_%E5%BB%A9%E7%B5%A6_%E8%A1%8C%E7%B3%A7%E9%A6%AC%E8%8D%89)、[《明史》卷八十二·食货六](https://zh.wikisource.org/zh-hans/%E6%98%8E%E5%8F%B2/%E5%8D%B782)、[《万历会计录》·文武官俸禄](https://www.shidianguji.com/book/7715686407620001842/chapter/1mmgh1y62dq8r)
  - 补充参考：高寿仙《[明代后期武职官员的薪俸收入状况](https://www.haijiaoshi.com/archives/14437)》（用于核对万历折银口径）
- 明清一两按约 37.3g 折算；实际衡制、米价随时代与地区存在浮动，以上换算仅供参考

# 注意事项

- 目前仅测试了 QQ onebot 机器人可用
- 外币工资会按招商银行实时汇率折算为人民币后再计算
- 招商银行接口为公开接口，若后续接口地址或字段调整，插件需要同步更新
