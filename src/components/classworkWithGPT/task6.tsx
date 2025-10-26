import { useState, type ComponentType } from 'react'

interface ToggleProps {
  content: string
  isVisible?: boolean
  toggleVisibility?: () => void
}

// HOC
const withToggleVisibility = <P extends ToggleProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props: P) => {
    const [isVisible, setIsVisible] = useState(false)
    const toggleVisibility = () => setIsVisible(!isVisible)
    return (
      <WrappedComponent
        {...props}
        isVisible={isVisible}
        toggleVisibility={toggleVisibility}
      />
    )
  }
}

// Компонент
const TextToggle = ({ content, isVisible, toggleVisibility }: ToggleProps) => {
  return (
    <div className="containerVisibility">
      <p>{isVisible ? content : 'Текст скрыт'}</p>
      <button className="toggleVisibility" onClick={toggleVisibility}>
        {isVisible ? 'Скрыть' : 'Показать'}
      </button>
    </div>
  )
}

// Применение HOC
export const EnhancedTextToggle = withToggleVisibility(TextToggle)

// Использование
// <EnhancedTextToggle content="Привет, это текст!" /> // Показывает текст или "Текст скрыт" + кнопку
