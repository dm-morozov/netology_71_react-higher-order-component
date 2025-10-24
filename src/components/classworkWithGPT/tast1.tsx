// Общая структура HOC

import type { ComponentType } from 'react'

export const withHOC = (WrappedComponent) => {
  return (props) => {
    // Дополнительная логика (например, состояние, пропсы)
    return <WrappedComponent {...props} />
  }
}

interface WithGreetingProps {
  name?: string
  greeting?: string
}

const withGreeting = <P extends WithGreetingProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props) => {
    const greeting = props.name ? `Привет, ${props.name}!` : 'Привет, Гость!'
    return <WrappedComponent {...props} greeting={greeting} />
  }
}

const WelcomeMessage = ({ greeting }) => {
  return <p>{greeting}</p>
}

export const EnhancedWelcomeMessage = withGreeting(WelcomeMessage)
