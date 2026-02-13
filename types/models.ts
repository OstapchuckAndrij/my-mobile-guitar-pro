enum NoteName {
  C = "C",
  D = "D",
  E = "E",
  F = "F",
  G = "G",
  A = "A",
  B = "B",
}

interface Note {
  name: NoteName;
  accidental: "natural" | "sharp" | "flat";
}

interface Fret {
  fretNumber: number;
  note: Note;
}

interface String {
  stringNumber: number;
  openNote: Note;
  frets: Fret[];
}

class Instrument {
  name: string;
  strings: String[];

  constructor(name: string, strings: String[]) {
    this.name = name;
    this.strings = strings;
  }
}

export { Fret, Instrument, Note, NoteName, String };
