// Classes for tables that show each row as a card on phones, tablets and small laptops
export const cardTable = {
  wrapper:
    "mx-auto mt-6 max-w-5xl xl:rounded-lg xl:bg-white xl:p-8 xl:shadow-md",
  table: "block w-full text-left xl:table",
  head: "hidden xl:table-header-group",
  body: "grid gap-3 sm:grid-cols-2 xl:table-row-group",
  row: "flex flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm xl:table-row xl:rounded-none xl:border-0 xl:border-b xl:p-0 xl:shadow-none xl:odd:bg-gray-50",
  cell: "wrap-anywhere xl:px-2 xl:py-2.5",
  // Replaces the column heading, which cards do not show
  label: "text-gray-600 xl:hidden",
};
