import moment from 'moment'
import type { ComponentType } from 'react'

moment.locale('ru')

interface DateTimeProps {
  date: string
  prettyDate?: string
}

function DateTime(props: { date: string }) {
  return <p className="date">{props.date}</p>
}

const withDateTimePretty = <P extends DateTimeProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props: P) => {
    const { date } = props
    const momentDate = moment(date)
    const prettyDate = momentDate.fromNow()

    return <WrappedComponent {...props} date={prettyDate} />
  }
}

export const EnhancedDateTimePretty = withDateTimePretty(DateTime)
