import React, { useState, useEffect, useMemo, useCallback } from 'react'
import styles from './CircleRadio.module.sass'
import getShortestRotation from '../../../utils/getShortestRotation'

interface CircleRadioProps {
  pointsCount?: number
  height?: number
  width?: number
  label?: string
  unactivePointSize?: number
  activePointSize?: number
  activePoint?: number
  startAngleOffset?: number
  onPointClick?: (index: number) => void
}

interface PointCustomCSSProperties extends React.CSSProperties {
  '--visual-scale'?: string | number
}

const CircleRadio: React.FC<CircleRadioProps> = ({
  pointsCount = 6,
  height = 536,
  width = 530,
  unactivePointSize = 6,
  activePointSize = 50,
  activePoint,
  startAngleOffset = 30,
  onPointClick,
  label,
}) => {
  const [currentRotation, setCurrentRotation] = useState(0)

  const circleRadius = (width * 2) / (8 * height) + height / 2
  const normalaizedRotation = -startAngleOffset - currentRotation

  useEffect(() => {
    if (activePoint) {
      const activePointIndex = activePoint - 1
      const anglePerPoint = 360 / pointsCount

      const targetRotation = -activePointIndex * anglePerPoint

      setCurrentRotation((prevRotation) =>
        getShortestRotation(prevRotation, targetRotation)
      )
    }
  }, [activePoint])

  const handlePointClick = useCallback(
    (index: number) => {
      onPointClick?.(index + 1)
    },
    [onPointClick]
  )

  const points = useMemo(() => {
    return Array.from({ length: pointsCount }).map((_, index) => {
      const angleInRadians = -Math.PI / 2 + (index * 2 * Math.PI) / pointsCount
      const x = circleRadius * Math.cos(angleInRadians)
      const y = circleRadius * Math.sin(angleInRadians)

      const pointStyle: PointCustomCSSProperties = {
        width: `${activePointSize}px`,
        height: `${activePointSize}px`,
        left: `calc(50% + ${x}px - ${activePointSize / 2}px)`,
        top: `calc(50% + ${y}px - ${activePointSize / 2}px)`,
        '--visual-scale': unactivePointSize / activePointSize,
      }

      return {
        index,
        pointStyle,
      }
    })
  }, [pointsCount, circleRadius, activePointSize, unactivePointSize])

  const circleStyles: React.CSSProperties = {
    width: circleRadius * 2,
    height: circleRadius * 2,
    transform: `rotate(${currentRotation + startAngleOffset}deg)`,
  }

  return (
    <div className={styles.circle} style={circleStyles}>
      {points.map(({ index, pointStyle }) => {
        return (
          <button
            key={index}
            className={`${styles.point} ${
              index + 1 === activePoint ? styles.pointActive : ''
            }`}
            style={pointStyle}
            onClick={() => handlePointClick(index)}
          >
            <div
              className={styles.pointContent}
              style={{
                transform: `rotate(${normalaizedRotation}deg)`,
              }}
            >
              <span className={styles.pointNumber}>{index + 1}</span>
              <span className={styles.pointLabel}>{label}</span>
            </div>
          </button>
        )
      })}
    </div>
  )
}

export default CircleRadio
