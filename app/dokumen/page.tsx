'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
} from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { getDokumenPelaut, updateDokumen } from '../actions/dokumenActions'

type PelautWithDocument = {
  id: number
  nama: string
  nik: string
  document: {
    ktp: boolean
    bukuPelaut: boolean
    bst: boolean
    passport: boolean
    mcu: boolean
  } | null
}

export default function DokumenPage() {
  const queryClient = useQueryClient()

  const { data: pelaut = [] } = useQuery({
    queryKey: ['dokumenPelaut'],
    queryFn: getDokumenPelaut,
  })

  const updateMutation = useMutation({
    mutationFn: ({ pelautId, field, value }: { pelautId: number, field: string, value: boolean }) =>
      updateDokumen(pelautId, field, value),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dokumenPelaut'] })
    },
  })

  const columns: ColumnDef<PelautWithDocument>[] = [
    {
      accessorKey: 'nama',
      header: 'Nama',
    },
    {
      accessorKey: 'nik',
      header: 'NIK',
    },
    {
      id: 'ktp',
      header: 'KTP',
      cell: ({ row }) => {
        const pelaut = row.original
        const value = pelaut.document?.ktp ?? false
        return (
          <Checkbox
            checked={value}
            onCheckedChange={(checked) => updateMutation.mutate({
              pelautId: pelaut.id,
              field: 'ktp',
              value: checked as boolean
            })}
          />
        )
      },
    },
    {
      id: 'bukuPelaut',
      header: 'Buku Pelaut',
      cell: ({ row }) => {
        const pelaut = row.original
        const value = pelaut.document?.bukuPelaut ?? false
        return (
          <Checkbox
            checked={value}
            onCheckedChange={(checked) => updateMutation.mutate({
              pelautId: pelaut.id,
              field: 'bukuPelaut',
              value: checked as boolean
            })}
          />
        )
      },
    },
    {
      id: 'bst',
      header: 'BST',
      cell: ({ row }) => {
        const pelaut = row.original
        const value = pelaut.document?.bst ?? false
        return (
          <Checkbox
            checked={value}
            onCheckedChange={(checked) => updateMutation.mutate({
              pelautId: pelaut.id,
              field: 'bst',
              value: checked as boolean
            })}
          />
        )
      },
    },
    {
      id: 'passport',
      header: 'Passport',
      cell: ({ row }) => {
        const pelaut = row.original
        const value = pelaut.document?.passport ?? false
        return (
          <Checkbox
            checked={value}
            onCheckedChange={(checked) => updateMutation.mutate({
              pelautId: pelaut.id,
              field: 'passport',
              value: checked as boolean
            })}
          />
        )
      },
    },
    {
      id: 'mcu',
      header: 'MCU',
      cell: ({ row }) => {
        const pelaut = row.original
        const value = pelaut.document?.mcu ?? false
        return (
          <Checkbox
            checked={value}
            onCheckedChange={(checked) => updateMutation.mutate({
              pelautId: pelaut.id,
              field: 'mcu',
              value: checked as boolean
            })}
          />
        )
      },
    },
    {
      id: 'status',
      header: 'Status Kelengkapan',
      cell: ({ row }) => {
        const pelaut = row.original
        const doc = pelaut.document
        const isComplete = doc && doc.ktp && doc.bukuPelaut && doc.bst && doc.passport && doc.mcu
        return (
          <Badge variant={isComplete ? 'default' : 'destructive'}>
            {isComplete ? 'Lengkap' : 'Tidak Lengkap'}
          </Badge>
        )
      },
    },
  ]

  const table = useReactTable({
    data: pelaut,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="space-y-6">
      <div className="rounded-md border">
        <table className="w-full">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="text-left p-4">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-t">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="p-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="h-24 text-center">
                  No results.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}