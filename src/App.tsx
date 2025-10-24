import './App.css'
import { EnhancedTitleDisplay } from './components/classworkWithGPT/task2'
import { EnhancedWelcomeMessage } from './components/classworkWithGPT/tast1'

function App() {
  return (
    <>
      <div className="container">
        <EnhancedWelcomeMessage name="Алексей" />
        <EnhancedWelcomeMessage />
      </div>
      <div className="container">
        {/* Выведет: Заголовок: Моя страница */}
        <EnhancedTitleDisplay prefix="Моя страница" />
        {/* // Выведет: Заголовок: Без названия */}
        <EnhancedTitleDisplay />
      </div>
    </>
  )
}

export default App
