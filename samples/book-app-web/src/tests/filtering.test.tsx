import { describe, expect, it } from "vitest";
import { filterBooks, type BookFiltersState } from "../App";
import { books } from "../data/books";

const defaultFilters: BookFiltersState = {
  searchTerm: "",
  selectedGenre: "all",
  readingStatus: "all"
};

describe("filterBooks", () => {
  it("matches title and author searches without depending on letter case", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "hobbit"
    });

    expect(results.map((book) => book.title)).toEqual(["The Hobbit"]);
  });

  it.each([
    ["title", "hobbit", "HoBbIt"],
    ["author", "tolkien", "ToLkIeN"]
  ])("returns the same expected book for lowercase, uppercase, and mixed-case %s searches", (
    _field, searchTerm, mixedCaseSearchTerm
  ) => {
    const lowercaseResults = filterBooks(books, { ...defaultFilters, searchTerm });
    const uppercaseResults = filterBooks(books, {
      ...defaultFilters,
      searchTerm: searchTerm.toUpperCase()
    });
    const mixedCaseResults = filterBooks(books, {
      ...defaultFilters,
      searchTerm: mixedCaseSearchTerm
    });

    expect(lowercaseResults.map((book) => book.title)).toEqual(["The Hobbit"]);
    expect(uppercaseResults).toEqual(lowercaseResults);
    expect(mixedCaseResults).toEqual(lowercaseResults);
  });

  it("trims search terms", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "  The Hobbit  "
    });

    expect(results.map((book) => book.title)).toEqual(["The Hobbit"]);
  });

  it("returns no books for an unmatched search", () => {
    expect(filterBooks(books, {
      ...defaultFilters,
      searchTerm: "not in this collection"
    })).toEqual([]);
  });

  it("filters by genre and reading status together", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      selectedGenre: "Fantasy",
      readingStatus: "unread"
    });

    expect(results.map((book) => book.title)).toEqual(["The Night Circus"]);
  });
});
