'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { addJobVacancy } from '../actions/jobActions'
import { Plus } from 'lucide-react'

export default function AddJobDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const form = useForm({
    defaultValues: {
      namaKapal: '',
      jenisKapal: '',
      posisi: '',
      gaji: 0,
      negara: '',
    },
  })

  const onSubmit = async (data: {
    namaKapal: string
    jenisKapal: string
    posisi: string
    gaji: number
    negara: string
  }) => {
    await addJobVacancy(data)
    setIsOpen(false)
    form.reset()
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Lowongan
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tambah Lowongan Kapal</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="namaKapal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Kapal</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="jenisKapal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Jenis Kapal</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Tanker, Cargo, dll" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="posisi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Posisi</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="gaji"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Gaji (USD)</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} onChange={(e) => field.onChange(Number(e.target.value))} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="negara"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Negara</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Simpan</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}