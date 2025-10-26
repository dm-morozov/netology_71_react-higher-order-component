import { useState, type ComponentType } from 'react'

interface ClickCounterProps {
  clickCount?: number
  incrementCount?: () => void
}

// HOC
const withClickCounter = <P extends ClickCounterProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props: P) => {
    const [clickCount, setClickCount] = useState(0)
    const incrementCount = () => setClickCount(clickCount + 1)
    return (
      <WrappedComponent
        {...props}
        clickCount={clickCount}
        incrementCount={incrementCount}
      />
    )
  }
}

// Компонент
const ClickButton = ({ clickCount, incrementCount }: ClickCounterProps) => {
  return (
    <div>
      <button onClick={incrementCount}>Клик</button>
      <p>Кликов: {clickCount}</p>
    </div>
  )
}

// Применение HOC
export const EnhancedClickButton = withClickCounter(ClickButton)

// Использование
// <EnhancedClickButton /> // Показывает "Кликов: 0" и кнопку, при клике увеличивает счётчик
