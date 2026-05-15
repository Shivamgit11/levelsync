import { useMemo } from "react";

export const BrowseBooksOptionsearchselect = [
  {
    label: "Search Books",
    type: "input",
    placeholder: "Search books...",
    name: "searchText",
  },
  {
    label: "Select Book Type",
    type: "select",
    placeholder: "select option",
    name: "title",
    options: [
      {
        select: false,
        name: "All",
        value: "all",
      },
      {
        select: true,
        name: "ISBN",
        value: "isbn",
      },
      {
        select: false,
        name: "Title",
        value: "title",
      },
      {
        select: false,
        name: "Author",
        value: "author",
      },
    ],
  },
];
export const BrowseContactsOptionsearchselect = [
  {
    label: "Search Database",
    type: "input",
    placeholder: "Add database...",
    name: "databasename",
  },
  {
    label: "Select Type",
    type: "select",
    placeholder: "select option",
    name: "databasetype",
    options: [
      {
        select: true,
        name: "Select Type",
      },
      {
        select: false,
        name: "University",
      },
      {
        select: false,
        name: "Institute",
      },
    ],
  },
];
export const BrowseUnivetsityOptionSearchSelect = [
  {
    label: "Search Database",
    type: "input",
    placeholder: "Add database...",
    name: "databasename",
  },
];

export const BrowseLevelOptionsearchselect = [
  {
    label: "Search Database",
    type: "input",
    placeholder: "Add database...",
    name: "search",
  },
  {
    label: "Filter search",
    type: "select",
    placeholder: "select option",
    name: "criteria",
    options: [
      {
        select: true,
        name: "All",
        value: "all",
      },
      {
        select: false,
        name: "Code",
        value: "code",
      },
      {
        select: false,
        name: "Description",
        value: "description",
      },
    ],
  },
];
