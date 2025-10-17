// pages/Members/List.tsx
import React, { useMemo, useState } from "react";
import { membersInitial } from "../../api/mock";
import type { Member } from "../types";
import { useNavigate } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";

export default function MembersList() {
  const navigate = useNavigate();
  const [data, setData] = useState<Member[]>(membersInitial);
  const [globalFilter, setGlobalFilter] = useState("");

  const columns = useMemo<ColumnDef<Member>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Name",
        cell: (info) => info.getValue() as string,
      },
      { accessorKey: "email", header: "Email" },
      {
        accessorKey: "role",
        header: "Role",
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex gap-2">
            <button onClick={() => navigate(`/members/${row.original.id}`)} className="text-blue-600">View</button>
          </div>
        ),
      },
    ],
    [navigate]
  );

  // simple client-side filter
  const filtered = data.filter((m) =>
    [m.name, m.email, m.role].join(" ").toLowerCase().includes(globalFilter.toLowerCase())
  );

  const table = useReactTable({
    data: filtered,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Members</h1>
        <div>
          <button onClick={() => navigate("/members/new")} className="px-3 py-1 bg-green-600 text-white rounded">+ New</button>
        </div>
      </div>

      <div className="mb-4">
        <input
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder="Filter members..."
          className="border p-2 rounded w-full max-w-sm"
        />
      </div>

      <table className="min-w-full bg-white rounded">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id} className="text-left p-2 border-b">
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} className="hover:bg-gray-50">
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="p-2 border-b">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
