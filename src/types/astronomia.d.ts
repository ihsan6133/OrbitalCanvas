declare module 'astronomia/planetposition' {
  export class Planet {
    constructor(data: any);
    position(jd: number): {
      lon: number;
      lat: number;
      range: number;
    };
    position2000(jd: number): {
      lon: number;
      lat: number;
      range: number;
    };
  }
}

declare module 'astronomia/moonposition' {
  export function position(jd: number): {
    lon: number;
    lat: number;
    range: number;
  }
}

declare module 'astronomia/data/vsop87Bearth' {
  const data: any;
  export default data;
}

declare module 'astronomia/data/vsop87Bmercury' {
  const data: any;
  export default data;
}

declare module 'astronomia/data/vsop87Bvenus' {
  const data: any;
  export default data;
}

declare module 'astronomia/data/vsop87Bmars' {
  const data: any;
  export default data;
}

declare module 'astronomia/data/vsop87Bjupiter' {
  const data: any;
  export default data;
}

declare module 'astronomia/data/vsop87Bsaturn' {
  const data: any;
  export default data;
}

declare module 'astronomia/data/vsop87Buranus' {
  const data: any;
  export default data;
}

declare module 'astronomia/data/vsop87Bneptune' {
  const data: any;
  export default data;
}


declare module 'astronomia/julian' {
  export function CalendarGregorianToJD(
    year: number,
    month: number,
    day: number
  ): number;
}
