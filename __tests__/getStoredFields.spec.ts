import { describe, expect, it } from "vitest";

import { addAll, createIndex, discard, getStoredFields } from "../src/index.js";

describe(getStoredFields, () => {
  it("returns the stored fields for the given document ID, or undefined if the document is not in the index", () => {
    interface Document {
      id: number;
      text: string;
      title: string;
    }
    const documents = [
      {
        id: 1,
        title: "Divina Commedia",
        text: "Nel mezzo del cammin di nostra vita",
      },
      {
        id: 2,
        title: "I Promessi Sposi",
        text: "Quel ramo del lago di Como",
      },
    ];
    const index = createIndex<number, Document>({
      fields: ["title", "text"],
      storeFields: ["title", "text"],
    });

    addAll(index, documents);

    expect(getStoredFields(index, 1)).toStrictEqual({
      title: "Divina Commedia",
      text: "Nel mezzo del cammin di nostra vita",
    });
    expect(getStoredFields(index, 2)).toStrictEqual({
      title: "I Promessi Sposi",
      text: "Quel ramo del lago di Como",
    });
    expect(getStoredFields(index, 3)).toBeUndefined();

    discard(index, 1);

    expect(getStoredFields(index, 1)).toBeUndefined();
  });
});
