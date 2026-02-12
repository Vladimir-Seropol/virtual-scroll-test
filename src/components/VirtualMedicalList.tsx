import { useEffect, useRef, useState, useCallback } from 'react'
import type { MedicalRecord } from '../types/types'
import { TOTAL_RECORDS } from '../types/types'
import { fetchMedicalRecords } from '../api/medicalApi'
import { useVirtual } from '../hooks/useVirtual'
import Row from './Row'

const DESKTOP_ROW_HEIGHT = 56
const MOBILE_ROW_HEIGHT = 72
const OVERSCAN = 5

export const VirtualMedicalList = () => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<number | null>(null)

  const [scrollTop, setScrollTop] = useState(0)
  const [containerHeight, setContainerHeight] = useState(0)
  const [rowHeight, setRowHeight] = useState(DESKTOP_ROW_HEIGHT)
  const [data, setData] = useState<Map<number, MedicalRecord>>(new Map())
  const [, setLoading] = useState(false)

  const { startIndex, endIndex } = useVirtual(
    scrollTop,
    containerHeight,
    rowHeight,
    TOTAL_RECORDS,
    OVERSCAN
  )

 
  const handleScroll = useCallback(() => {
    const el = containerRef.current
    if (!el) return

    if (frameRef.current) return

    frameRef.current = requestAnimationFrame(() => {
      setScrollTop(el.scrollTop)
      frameRef.current = null
    })
  }, [])

  
  useEffect(() => {
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [])


  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)')

    const update = () => {
      setRowHeight(
        media.matches ? MOBILE_ROW_HEIGHT : DESKTOP_ROW_HEIGHT
      )
    }

    update()
    media.addEventListener('change', update)

    return () => media.removeEventListener('change', update)
  }, [])

  
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new ResizeObserver(() => {
      setContainerHeight(el.clientHeight)
    })

    observer.observe(el)
    return () => observer.disconnect()
  }, [])


  useEffect(() => {
    if (containerHeight === 0) return 
    
    let cancelled = false

    const hasMissingItems = () => {
      for (let i = startIndex; i < endIndex; i++) {
        if (!data.has(i)) return true
      }
      return false
    }

    if (!hasMissingItems()) return

    const load = async () => {
      setLoading(true)

      try {

        const items = await fetchMedicalRecords(
          startIndex,
          endIndex - startIndex + OVERSCAN 
        )

        if (cancelled) return

        setData((prev) => {
          const next = new Map(prev)
          items.forEach((item) => {
            next.set(item.id, item)
          })
          return next
        })
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [startIndex, endIndex, containerHeight, data]) 

  return (
    <div className="wrapper">
      <h2 className="title">Медкарты</h2>

      <div
        ref={containerRef}
        className="scroll-container"
        onScroll={handleScroll}
      >
        <div
          style={{
            height: TOTAL_RECORDS * rowHeight,
            width: '100%'
          }}
        >
        
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            transform: `translateY(${startIndex * rowHeight}px)`,
            width: '100%'
          }}>
            {Array.from({ length: endIndex - startIndex }).map((_, i) => {
              const index = startIndex + i
              const item = data.get(index)

              return (
                <Row
                  key={index}
                  index={i}
                  item={item}
                  rowHeight={rowHeight}
                />
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
