// Общая структура HOC

import type { ComponentType } from 'react'

interface WithGreetingProps {
  name?: string
  greeting?: string
}

const withGreeting = <P extends WithGreetingProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props: P) => {
    const greeting = props.name ? `Привет, ${props.name}!` : 'Привет, Гость!'
    return <WrappedComponent {...props} greeting={greeting} />
  }
}

const WelcomeMessage = ({ greeting }: WithGreetingProps) => {
  return <p>{greeting}</p>
}

export const EnhancedWelcomeMessage = withGreeting(WelcomeMessage)
