import moment from 'moment'
import './App.css'
import { EnhancedTitleDisplay } from './components/classworkWithGPT/task2'
import { EnhancedClickButton } from './components/classworkWithGPT/task3'
import { EnhancedStatusDisplay } from './components/classworkWithGPT/task4'
import { EnhancedTextDisplay } from './components/classworkWithGPT/task5'
import { EnhancedTextToggle } from './components/classworkWithGPT/task6'
import { EnhancedUpdateDisplay } from './components/classworkWithGPT/task7'
import { EnhancedWelcomeMessage } from './components/classworkWithGPT/tast1'
import withDateTimePretty from './components/FormattingPublicationDate/FormattingPublicationDate'
import BlockIllumination from './components/BlockIllumination/BlockIllumination'

function DateTime(props: { date: string }) {
  return <p className="date">{props.date}</p>
}

const EnhancedDateTimePretty = withDateTimePretty(DateTime)

function Video(props: { url: string; date: string }) {
  return (
    <div className="video">
      <iframe
        src={props.url}
        allow="autoplay; encrypted-media"
        allowFullScreen
      ></iframe>
      <EnhancedDateTimePretty date={props.date} />
    </div>
  )
}

function VideoList(props: { list: { url: string; date: string }[] }) {
  return props.list.map((item, index) => (
    <Video key={index} url={item.url} date={item.date} />
  ))
}

function App() {
  const list = [
    {
      url: 'https://www.youtube.com/embed/RvoQ_e4oiJM?si=jGB4du35p1GajcFz',
      date: moment().subtract(12, 'minutes').format('YYYY-MM-DD HH:mm:ss'), // "12 минут назад"
    },
    {
      url: 'https://www.youtube.com/embed/1F7TRne9qRI?si=fOmiwBZeW1yvO0L2',
      date: moment().subtract(5, 'hours').format('YYYY-MM-DD HH:mm:ss'), // "5 часов назад"
    },
    {
      url: 'https://www.youtube.com/embed/rN6nlNC9WQA?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2017-07-31 13:24:00',
    },
    {
      url: 'https://www.youtube.com/embed/dVkK36KOcqs?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2018-03-03 12:10:00',
    },
    {
      url: 'https://www.youtube.com/embed/xGRjCa49C6U?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2018-02-03 23:16:00',
    },
    {
      url: 'https://www.youtube.com/embed/RK1K2bCg4J8?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2018-01-03 12:10:00',
    },
    {
      url: 'https://www.youtube.com/embed/TKmGU77INaM?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2018-01-01 16:17:00',
    },
    {
      url: 'https://www.youtube.com/embed/TxbE79-1OSI?rel=0&amp;controls=0&amp;showinfo=0',
      date: '2017-12-02 05:24:00',
    },
  ]

  return (
    <>
      <div className="container">
        <h3>Задача 1 - приветствие</h3>
        <EnhancedWelcomeMessage name="Алексей" />
        <EnhancedWelcomeMessage />
      </div>
      <div className="container">
        <h3>Задача 2 - заголовок</h3>
        <EnhancedTitleDisplay prefix="Моя страница" />
        {/* // Выведет: Заголовок: Без названия */}
        <EnhancedTitleDisplay />
      </div>
      <div className="container">
        <h3>Задача 3 - счётчик кликов</h3>
        <EnhancedClickButton />
      </div>
      <div className="container">
        <h3>Задача 4 - статус активности</h3>
        <EnhancedStatusDisplay isActive={true} />
        <EnhancedStatusDisplay isActive={false} />
        <EnhancedStatusDisplay />
      </div>
      <div className="container">
        <h3>Задача 5 - Префикс текста</h3>
        <EnhancedTextDisplay text="Привет, мир!" />
        <EnhancedTextDisplay />
      </div>
      <div className="container">
        <h3>Задача 6 - Переключение видимости</h3>
        <EnhancedTextToggle content="Привет, это текст!" />
      </div>
      <div className="container">
        <h3>Задача 7 - Время обновления</h3>
        <EnhancedUpdateDisplay content="Мой текст" />
      </div>
      <div className="container">
        <h3>Задача 8 - Форматирование даты публикации</h3>
        <div className="video-container">
          <VideoList list={list} />
        </div>
      </div>
      <div className="container">
        <h3>Задача 9 - Подсвечивание блоков (Иллюминация)</h3>
        <BlockIllumination />
      </div>
    </>
  )
}

export default App
