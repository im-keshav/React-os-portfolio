import React, { useEffect, useState } from 'react'

const formatDateTime = (date) => {
  const dayName = date.toLocaleDateString('en-US', { weekday: 'short' })
  const dayNumber = date.getDate()
  const monthName = date.toLocaleDateString('en-US', { month: 'short' })

  let hours = date.getHours()
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const meridiem = hours >= 12 ? 'PM' : 'AM'

  hours = hours % 12 || 12

  return `${dayName} ${dayNumber} ${monthName} ${hours}:${minutes}${meridiem}`
}

const DateTime = () => {
  const [currentDateTime, setCurrentDateTime] = useState(() => new Date())

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDateTime(new Date())
    }, 1000)

    return () => clearInterval(intervalId)
  }, [])

  return <div>{formatDateTime(currentDateTime)}</div>
}

export default DateTime
