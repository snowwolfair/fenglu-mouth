export const usage = `
<h1>俸禄查询</h1>

<p>目前仅测试了 <b>Onebot</b> 协议</p>

<p>仓库地址：<a href="https://github.com/snowwolfair/fenglu-mouth">https://github.com/snowwolfair/fenglu-mouth</a></p>

<p style="color: #f39c12;">插件使用问题 / Bug反馈 / 建议 请 添加QQ群 <b style="color: #bd73fa;">156529412</b> 或在仓库中发 <a href="https://github.com/snowwolfair/daynew/issues" >issue</a> </p>

<details>
<summary>灵感来源于该梗图 </summary>
<img src="https://github.com/snowwolfair/fenglu-mouth/raw/master/images/chat.jpg" alt="chart" />
</details>

<h2>食用方法</h2>
<p> 发送 <b style="color: #08b402ff;">elu</b> 或 <b style="color: #08b402ff;">查询俸禄</b> 可带工资参数直接查询，如 <b>elu 5000</b>；不带参数时按提示输入工资</p>
<p> 支持选项 <b>-d/--dynasty</b> 临时指定朝代、<b>-c/--currency</b> 临时指定货币，例如 <b>elu -d 清朝 -c 人民币 5000</b></p>
<hr>
<p> 行情源可在配置中选择：<b>招商银行公开行情接口</b>（默认，无需 API Key）或 <b>goldapi.io</b>（需配置 API Key）</p>
<p> 招行源：金价取 <b>Au99.99</b>（元/克），银价取 <b>Ag(T+D)</b>（元/千克，已换算为元/克）</p>
<p> 外币工资会按招商银行实时汇率折算为人民币后再计算</p>
<hr>
<p><b>官职换算口径：</b>目前仅明朝、清朝在银两结算（金属选“银”）时计算官职。秦朝、东汉、唐朝俸禄主要为粟米、钱谷或钱帛，并非以白银计俸，故不做官职换算。</p>
<p> 清朝：按正俸 + 恩俸（双倍正俸）折算月俸银，参考 <a href="https://zh.wikisource.org/zh-hans/%E6%AC%BD%E5%AE%9A%E5%A4%A7%E6%B8%85%E6%9C%83%E5%85%B8/%E5%8D%B7%E5%8D%81%E5%85%AB">《钦定大清会典》卷十八·俸饷</a></p>
<p> 明朝：按洪武二十五年月俸米标准，折银采用万历《大明会典》在京文官本色/折色折银口径（米12石按0.65两/石计，仅含正俸，不含柴薪银等津贴）</p>
<p> 参考史料：<a href="https://zh.wikisource.org/zh-hans/%E5%A4%A7%E6%98%8E%E6%9C%83%E5%85%B8/%E5%8D%B7%E4%B9%8B%E4%B8%89%E5%8D%81%E4%B9%9D_%E5%BB%A9%E7%A5%BF%E4%BA%8C_%E4%BF%B8%E7%B5%A6_%E5%BB%A9%E7%B5%A6_%E8%A1%8C%E7%B3%A7%E9%A6%AC%E8%8D%89">《大明会典》卷三十九·俸给</a>、<a href="https://zh.wikisource.org/zh-hans/%E6%98%8E%E5%8F%B2/%E5%8D%B782">《明史》卷八十二·食货六</a>、<a href="https://www.shidianguji.com/book/7715686407620001842/chapter/1mmgh1y62dq8r">《万历会计录》·文武官俸禄</a>；明清一两按约 37.3g 折算</p>
`;
