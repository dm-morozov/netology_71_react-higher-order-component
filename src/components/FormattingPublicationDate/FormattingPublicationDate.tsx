import moment from 'moment'
import type { ComponentType } from 'react'

moment.locale('ru')

interface DateTimeProps {
  date: string
}

const withDateTimePretty = <P extends DateTimeProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props: P) => {
    const { date } = props
    const momentDate = moment(date)
    const formattedDate = momentDate.fromNow()

    return <WrappedComponent {...props} date={formattedDate} />
  }
}

export default withDateTimePretty
