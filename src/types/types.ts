export interface MedicalRecord {
  id: number
  patient: string
  phone: string
}

export const TOTAL_RECORDS = 10000

export interface RowProps {
  index: number
  item?: MedicalRecord
  rowHeight: number
}

