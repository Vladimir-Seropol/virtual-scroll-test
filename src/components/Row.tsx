import type { RowProps } from "../types/types"

const Row = ({ index, item, rowHeight }: RowProps) => {
  return (
    <div
      className="row"
      style={{ top: index * rowHeight, height: rowHeight }}
    >
      {item ? (
        <>
          <div className="cell name">{item.patient}</div>
          <div className="cell phone">{item.phone}</div>
          <div className="cell id">{item.id}</div>
        </>
      ) : (
        <SkeletonRow rowHeight={rowHeight} />
      )}
    </div>
  )
}

export const SkeletonRow = ({ rowHeight }: { rowHeight: number }) => {
  return (
    <>
      <div className="cell skeleton" style={{ height: rowHeight * 0.6 }} />
    <div className="cell skeleton" style={{ height: rowHeight * 0.6 }} />
    <div className="cell skeleton" style={{ height: rowHeight * 0.6 }} />
    </>
  )
}

export default Row