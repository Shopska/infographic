import { Type, type Schema } from "@google/genai";

const metricValueSchema = (label: string): Schema => ({
  type: Type.OBJECT,
  nullable: true,
  description:
    `${label}. Якщо цього показника немає в документі — поверни null ` +
    `для всього об'єкта. Ніколи не вигадуй і не оцінюй значення.`,
  properties: {
    value: {
      type: Type.NUMBER,
      description: "Голе числове значення без префіксів, суфіксів чи форматування (напр. 670, 1800, 50, 16500).",
    },
    prefix: {
      type: Type.STRING,
      nullable: true,
      description: "Текст перед числом у документі, напр. '>' якщо написано 'понад 670' або '>670'.",
    },
    suffix: {
      type: Type.STRING,
      nullable: true,
      description: "Текст одразу після числа, напр. '+' для '1800+' або '%' для '50%'.",
    },
    display: {
      type: Type.STRING,
      nullable: true,
      description:
        "Заповнюй тільки якщо число подане в особливому скороченому форматі, який не зводиться до " +
        "prefix+value+suffix — напр. '16,5 тис.' замість 16500. В інших випадках лиши null.",
    },
  },
  required: ["value"],
});

export const producersResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    period: {
      type: Type.OBJECT,
      description: "Період, за який складено звіт — береться з заголовка документа.",
      properties: {
        type: {
          type: Type.STRING,
          enum: ["monthly", "quarterly", "annual"],
          description: "'quarterly' для звіту за квартал, 'monthly' за місяць, 'annual' за рік.",
        },
        year: { type: Type.INTEGER, description: "Рік звіту, напр. 2026." },
        periodNumber: {
          type: Type.INTEGER,
          description: "Номер кварталу (1-4) або місяця (1-12). Якщо type='annual', постав 1.",
        },
      },
      required: ["type", "year", "periodNumber"],
    },
    metrics: {
      type: Type.OBJECT,
      properties: {
        producersSupplying: metricValueSchema("Кількість українських виробників, що постачають товари в мережу Аврора"),
        storesCount: metricValueSchema("Кількість магазинів мережі, в які постачаються товари цих виробників"),
        ukrainianSharePercent: metricValueSchema("Частка українських товарів в асортименті, у відсотках"),
        producersInRomania: metricValueSchema("Кількість українських виробників, чиї товари представлені в магазинах Аврора в Румунії"),
        romaniaStores: metricValueSchema("Кількість магазинів мережі Аврора в Румунії"),
        employees: metricValueSchema("Кількість працівників компанії"),
      },
      required: [
        "producersSupplying",
        "storesCount",
        "ukrainianSharePercent",
        "producersInRomania",
        "romaniaStores",
        "employees",
      ],
    },
  },
  required: ["period", "metrics"],
};

export const PRODUCERS_EXTRACTION_PROMPT = `Ти витягуєш дані зі звіту компанії "Аврора Мультимаркет" про підтримку українських виробників.

Прочитай документ і поверни JSON строго за заданою схемою.

Правила:
- Бери значення тільки з тексту документа. Якщо якогось показника в документі немає — поверни null для цього показника, не вигадуй і не оцінюй число.
- Зберігай числа так, як вони подані: знак ">" або слово "понад" перед числом → prefix ">"; знак "+" одразу після числа → suffix "+"; знак "%" → suffix "%".
- Поле display заповнюй лише для нестандартного скороченого формату на кшталт "16,5 тис." — в усіх інших випадках лиши display порожнім (null).
- Період звіту (квартал/місяць/рік) бери з заголовка документа.`;
