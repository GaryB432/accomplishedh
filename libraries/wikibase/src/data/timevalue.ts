type PrecisionTime = {
  precision: number;
  time: string;
};

export function isoFrom(datavalue: { value: PrecisionTime }): string {
  const { time, precision } = datavalue.value;

  regularExpressionGate(time);

  if (precision < 11) {
    console.error(datavalue);
    throw new Error("Resolution is too low");
  }

  return time.slice(1);
}

export function longDateFrom(datavalue: { value: PrecisionTime }): string {
  const { time, precision } = datavalue.value;

  regularExpressionGate(time);

  const [datePart, timePart] = time.slice(1, -1).split("T");

  if (timePart !== "00:00:00") {
    throw new Error("too precise");
  }

  const dparts = datePart?.split("-");

  if (!dparts || dparts.length < 3) {
    throw new Error("missing important time stuff");
  }

  const y = Number(dparts.at(0));
  const m = Number(dparts.at(1));
  const d = precision < 11 ? 1 : Number(dparts.at(2));

  return Intl.DateTimeFormat("en-us", {
    month: "long",
    day: precision > 10 ? "numeric" : undefined,
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

function regularExpressionGate(time: string) {
  if (!time.match(/^[+-]\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/)) {
    throw new Error(`cannot make "${time}" into an ISO date`, {
      cause:
        "value does not match the format of Time_datatype ref: https://www.wikidata.org/wiki/Help:Dates#Time_datatype",
    });
  }
}

export function longDateFrom(datavalue: { value: PrecisionTime }): string {
  const { time, precision } = datavalue.value;

  if (!time.match(/^[+-]\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/)) {
    throw new Error(`cannot make "${time}" into an ISO date`, {
      cause:
        "value does not match the format of Time_datatype ref: https://www.wikidata.org/wiki/Help:Dates#Time_datatype",
    });
  }
  const [datePart, timePart] = time.slice(1, -1).split("T");

  if (timePart !== "00:00:00") {
    throw new Error("too precise");
  }

  const dparts = datePart?.split("-");

  if (!dparts || dparts.length < 3) {
    throw new Error("missing important time stuff");
  }

  const y = Number(dparts.at(0));
  const m = Number(dparts.at(1));
  const d = precision < 11 ? 1 : Number(dparts.at(2));

  return Intl.DateTimeFormat("en-us", {
    month: "long",
    day: precision > 10 ? "numeric" : undefined,
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}
