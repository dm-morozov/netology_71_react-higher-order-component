import { useState, useEffect, type ComponentType } from 'react'

interface UpdateProps {
  content: string
  lastUpdated?: string
}

const getCurrentTime = () => {
  const newTime = new Date()
  return `Последнее обновление: ${newTime.toLocaleTimeString()}`
}

// HOC
const withLastUpdated = <P extends UpdateProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props: P) => {
    const [lastUpdated, setLastUpdated] = useState(getCurrentTime())
    useEffect(() => {
      const interval = setInterval(() => {
        setLastUpdated(getCurrentTime())
      }, 5000)
      return () => clearInterval(interval)
    }, [])
    return <WrappedComponent {...props} lastUpdated={lastUpdated} />
  }
}

// Компонент
const UpdateDisplay = ({ content, lastUpdated }: UpdateProps) => {
  return (
    <div className="containerContentWithTime">
      <p>{content}</p>
      <p>{lastUpdated}</p>
    </div>
  )
}

// Применение HOC
export const EnhancedUpdateDisplay = withLastUpdated(UpdateDisplay)

// Использование
// <EnhancedUpdateDisplay content="Мой текст" /> // Показывает текст и время обновления
