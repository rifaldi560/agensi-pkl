import { getJobVacancies } from '../actions/jobActions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import SearchInput from './SearchInput'
import AddJobDialog from './AddJobDialog'
import DeleteJobButton from './DeleteJobButton'

export default async function LowonganPage() {
  const jobs = await getJobVacancies()

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <SearchInput />
        <AddJobDialog />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <Card key={job.id} className="relative">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{job.namaKapal}</CardTitle>
                <DeleteJobButton jobId={job.id} />
              </div>
              <Badge variant="secondary">{job.jenisKapal}</Badge>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Posisi:</strong> {job.posisi}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Negara:</strong> {job.negara}
              </p>
              <p className="text-2xl font-bold text-green-600">
                ${job.gaji.toLocaleString()} USD
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {jobs.length === 0 && (
        <p className="text-center text-gray-500">Tidak ada lowongan kapal.</p>
      )}
    </div>
  )
}