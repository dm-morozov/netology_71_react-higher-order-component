import type { ComponentType, FC } from 'react'
import { New, Popular, Standart } from './BlockIllumination'

interface WithHighlightProps {
  views: number
}
const withHighlight = <P extends WithHighlightProps>(
  WrappedComponent: ComponentType<P>
): FC<P> => {
  return (props: P) => {
    const { views } = props
    if (views >= 1000) {
      return (
        <Popular>
          <WrappedComponent {...props} />
        </Popular>
      )
    } else if (views < 100) {
      return (
        <New>
          <WrappedComponent {...props} />
        </New>
      )
    } else {
      return (
        <Standart>
          <WrappedComponent {...props} />
        </Standart>
      )
    }
  }
}

export default withHighlight
