// src/state/atoms.ts
import { atom } from "recoil";
import type { SearchResults, Profile } from "../state/types";


export const searchResultsState = atom<SearchResults | null>({
  key: "searchResultsState",
  default: null,
});

export const searchTermState = atom<string>({
  key: "searchTermState",
  default: "",
});

export const isLoadingState = atom<boolean>({
  key: "isLoadingState",
  default: false,
});

export const errorState = atom<string | null>({
  key: "errorState",
  default: null,
});

export const hasSearchedState = atom<boolean>({
  key: "hasSearchedState",
  default: false,
});
