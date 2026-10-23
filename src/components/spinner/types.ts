export interface Entry {
  name: string;
  subItems: string[];
}

export interface Winner {
  name: string;
  subItems?: string[];
  index: number;
}

export function toWinner(entry: Entry, index: number): Winner {
  return {
    name: entry.name,
    subItems: entry.subItems.length > 0 ? entry.subItems : undefined,
    index,
  };
}
