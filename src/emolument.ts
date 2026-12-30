export interface Dynasty {
  key: string;
  value: string;
  transform: number;
}

export const transformDynasty: Dynasty[] = [
  {
    key: "秦朝",
    value: "QIN",
    transform: 16.14,
  },
  {
    key: "东汉",
    value: "HAN",
    transform: 15,
  },
  {
    key: "唐朝",
    value: "TANG",
    transform: 40,
  },
  {
    key: "明朝",
    value: "MING",
    transform: 37.3,
  },
  {
    key: "清朝",
    value: "QING",
    transform: 37.3,
  },
];

export function findDynasty(key: string) {
  return transformDynasty.find((item) => item.key == key);
}

export function calcEmolument(
  salary: number,
  currencyToCny: number,
  dynasty: Dynasty,
  pricePerGram: number,
) {
  const pricePerTael = dynasty.transform * pricePerGram;
  return ((salary * currencyToCny) / pricePerTael).toFixed(2);
}

// 明朝：洪武二十五年月俸米标准，折银按万历《大明会典》在京文官本色/折色折银口径
// （每年本色米12石按0.65两/石折算，仅含正俸，不含柴薪银等津贴）
export function MINGofficial(emolument: number) {
  if (emolument < 2.28) {
    return "未入流，担任职位：典史、驿丞";
  }
  if (2.28 <= emolument && emolument < 2.41) {
    return "从九品，担任职位：州吏目、府照磨";
  }
  if (2.41 <= emolument && emolument < 2.54) {
    return "正九品，担任职位：主簿、府知事";
  }
  if (2.54 <= emolument && emolument < 2.68) {
    return "从八品，担任职位：国子监助教、光禄寺监事";
  }
  if (2.68 <= emolument && emolument < 2.81) {
    return "正八品，担任职位：县丞、府经历";
  }
  if (2.81 <= emolument && emolument < 2.94) {
    return "从七品，担任职位：给事中、州判官";
  }
  if (2.94 <= emolument && emolument < 3.07) {
    return "正七品，担任职位：知县、监察御史";
  }
  if (3.07 <= emolument && emolument < 3.61) {
    return "从六品，担任职位：州同知、盐运司判官";
  }
  if (3.61 <= emolument && emolument < 3.79) {
    return "正六品，担任职位：六部主事、府通判";
  }
  if (3.79 <= emolument && emolument < 4.20) {
    return "从五品，担任职位：员外郎、知州";
  }
  if (4.20 <= emolument && emolument < 5.21) {
    return "正五品，担任职位：六部郎中、千户";
  }
  if (5.21 <= emolument && emolument < 5.82) {
    return "从四品，担任职位：国子监祭酒、布政司参议";
  }
  if (5.82 <= emolument && emolument < 6.23) {
    return "正四品，担任职位：知府、佥都御史";
  }
  if (6.23 <= emolument && emolument < 8.05) {
    return "从三品，担任职位：太仆寺卿、都转运使";
  }
  if (8.05 <= emolument && emolument < 10.69) {
    return "正三品，担任职位：六部侍郎、按察使";
  }
  if (10.69 <= emolument && emolument < 13.33) {
    return "从二品，担任职位：布政使、都指挥同知";
  }
  if (13.33 <= emolument && emolument < 15.97) {
    return "正二品，担任职位：六部尚书、左右都御史";
  }
  if (15.97 <= emolument && emolument < 18.61) {
    return "从一品，担任职位：少师、少傅、少保";
  }
  return "正一品，担任职位：太师、太傅、太保、左右都督";
}

export function QINGofficial(emolument: number) {
  if (emolument < 5.25) {
    return "不入流，担任职位：驿丞、闸官";
  }
  if (5.25 <= emolument && emolument < 5.52) {
    return "从九品，担任职位：典史、吏目";
  }
  if (5.52 <= emolument && emolument < 6.67) {
    return "正九品，担任职位：主簿、巡检";
  }
  if (6.67 <= emolument && emolument < 7.5) {
    return "正八品，担任职位：司务、县丞";
  }
  if (7.5 <= emolument && emolument < 10.0) {
    return "正七品，担任职位：知府、国子监助教";
  }
  if (10.0 <= emolument && emolument < 13.33) {
    return "正六品，担任职位：主事、翰林院修撰";
  }
  if (13.33 <= emolument && emolument < 17.5) {
    return "正五品，担任职位：御史、六部郎中";
  }
  if (17.5 <= emolument && emolument < 21.67) {
    return "正四品，担任职位：翰林院侍读、国子监祭酒";
  }
  if (21.67 <= emolument && emolument < 25.83) {
    return "正三品，担任职位：按察使、大理寺少卿";
  }
  if (25.83 <= emolument && emolument < 30.0) {
    return "正二品，担任职位：六部侍郎、内务府总管";
  }
  if (emolument >= 30.0) {
    return "正一品，担任职位：大学士、六部尚书";
  }
  return "您的工资为资深等级";
}
