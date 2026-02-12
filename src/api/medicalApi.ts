import type { MedicalRecord } from '../types/types'
import { TOTAL_RECORDS } from '../types/types'


export function fetchMedicalRecords(
  startIndex: number,
  count: number
): Promise<MedicalRecord[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const result: MedicalRecord[] = []

      for (let i = startIndex; i < startIndex + count; i++) {
        if (i >= TOTAL_RECORDS) break

        result.push({
          id: i,
          patient: `Иванов Иван`,
          phone: `+7 (999) 999-99-${String(i % 100).padStart(2, '0')}`
        })
      }

      resolve(result)
    }, 500)
  })
}
