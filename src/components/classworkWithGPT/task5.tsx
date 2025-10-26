import { type ComponentType } from 'react'

interface TextProps {
  text?: string
  prefixedText?: string
}

// HOC
const withTextPrefix = <P extends TextProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props: P) => {
    const { text } = props
    const prefixedText = text ? `Текст: ${text}` : 'Текст: Пусто'
    return <WrappedComponent {...props} prefixedText={prefixedText} />
  }
}

// Компонент
const TextDisplay = ({ prefixedText }: TextProps) => {
  return <p>{prefixedText}</p>
}

// Применение HOC
export const EnhancedTextDisplay = withTextPrefix(TextDisplay)

// Использование
// <EnhancedTextDisplay text="Привет, мир!" /> // Выведет: Текст: Привет, мир!
// <EnhancedTextDisplay /> // Выведет: Текст: Пусто
