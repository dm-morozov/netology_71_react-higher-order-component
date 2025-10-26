// Уровень сложности: Начальный
// Цель: Научиться создавать HOC, который добавляет простой пропс на основе условия.
// Описание:
// Создайте HOC с именем withActiveStatus, который добавляет пропс status к компоненту. Пропс status будет содержать строку "Активен" или "Неактивен", в зависимости от переданного пропса isActive (булевого значения). Компонент должен отображать этот статус.
// Требования:

// Создайте HOC withActiveStatus, который:

// Принимает компонент (WrappedComponent).
// Проверяет пропс isActive (тип boolean) и формирует пропс status:

// Если isActive === true, то status = "Активен".
// Если isActive === false или не передан, то status = "Неактивен".

// Создайте компонент StatusDisplay, который отображает пропс status в элементе <p>.
// Примените HOC к StatusDisplay.
// (Бонус) Добавьте стили с помощью Tailwind CSS, чтобы статус "Активен" был зелёным, а "Неактивен" — красным.

import { type ComponentType } from 'react'

interface StatusProps {
  isActive?: boolean
  status?: string
}

// HOC
const withActiveStatus = <P extends StatusProps>(
  WrappedComponent: ComponentType<P>
) => {
  return (props: P) => {
    const status = props.isActive ? 'Активен' : 'Неактивен'
    return <WrappedComponent {...props} status={status} />
  }
}

// Компонент
const StatusDisplay = ({ status }: StatusProps) => {
  return <p>{status}</p>
}

// Применение HOC
export const EnhancedStatusDisplay = withActiveStatus(StatusDisplay)

// Использование
// <EnhancedStatusDisplay isActive={true} /> // Выведет: Активен
// <EnhancedStatusDisplay isActive={false} /> // Выведет: Неактивен
// <EnhancedStatusDisplay /> // Выведет: Неактивен
