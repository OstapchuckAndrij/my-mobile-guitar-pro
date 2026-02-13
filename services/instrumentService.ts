import { Instrument, NoteName, String } from "@/types/models";

// Define guitar strings (standard tuning)
const GUITAR_STRINGS: String[] = [
  {
    stringNumber: 1,
    openNote: { name: NoteName.E, accidental: "natural" },
    frets: [],
  },
  {
    stringNumber: 2,
    openNote: { name: NoteName.B, accidental: "natural" },
    frets: [],
  },
  {
    stringNumber: 3,
    openNote: { name: NoteName.G, accidental: "natural" },
    frets: [],
  },
  {
    stringNumber: 4,
    openNote: { name: NoteName.D, accidental: "natural" },
    frets: [],
  },
  {
    stringNumber: 5,
    openNote: { name: NoteName.A, accidental: "natural" },
    frets: [],
  },
  {
    stringNumber: 6,
    openNote: { name: NoteName.E, accidental: "natural" },
    frets: [],
  },
];

class InstrumentPool {
  private instruments: Map<string, Instrument> = new Map();

  /**
   * Create a new guitar instrument and add it to the pool
   */
  createGuitar(id: string, name: string = "Guitar"): Instrument {
    const guitar = new Instrument(name, GUITAR_STRINGS);
    this.instruments.set(id, guitar);
    return guitar;
  }

  /**
   * Get an instrument by ID
   */
  getInstrument(id: string): Instrument | undefined {
    return this.instruments.get(id);
  }

  /**
   * Get all instruments
   */
  getAllInstruments(): Instrument[] {
    return Array.from(this.instruments.values());
  }

  /**
   * Remove an instrument from the pool
   */
  removeInstrument(id: string): boolean {
    return this.instruments.delete(id);
  }

  /**
   * Get total number of instruments
   */
  getCount(): number {
    return this.instruments.size;
  }

  /**
   * Clear all instruments
   */
  clearAll(): void {
    this.instruments.clear();
  }
}

// Export singleton instance
export const instrumentPool = new InstrumentPool();
