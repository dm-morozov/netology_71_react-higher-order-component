import { type ComponentType } from 'react'

interface TitleProps {
  prefix?: string
  title?: string
}

// HOC
const withTitle = <P extends TitleProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props: P) => {
    const title = props.prefix
      ? `Заголовок: ${props.prefix}`
      : 'Заголовок: Без названия'
    return <WrappedComponent {...props} title={title} />
  }
}

// Компонент
const TitleDisplay = ({ title }: TitleProps) => {
  return <p>{title}</p>
}

// Применение HOC
export const EnhancedTitleDisplay = withTitle(TitleDisplay)
