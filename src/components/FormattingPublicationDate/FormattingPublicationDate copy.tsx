// src/components/BlockIllumination/BlockIllumination.tsx

import React from 'react' // Импорт React для JSX/TSX

// Интерфейс для данных элемента списка (видео или статья)
interface ListItem {
  type: 'video' | 'article' // Тип элемента: видео или статья
  url?: string // URL для видео (опционально, используется только для type: 'video')
  title?: string // Заголовок для статьи (опционально, используется только для type: 'article')
  views: number // Количество просмотров/прочтений (обязательное число)
}

// Пропсы для компонентов New и Popular (children — это оборачиваемый контент)
interface WrapProps {
  children: React.ReactNode // children — JSX-элемент или компонент, который оборачивается
}

// Компонент New: Оборачивает контент в div с классами для "нового" блока
const New: React.FC<WrapProps> = ({ children }) => {
  return (
    <div className="wrap-item wrap-item-new">
      <span className="label">New!</span>
      {children}
    </div>
  )
}

// Компонент Popular: Оборачивает контент в div с классами для "популярного" блока
const Popular: React.FC<WrapProps> = ({ children }) => {
  return (
    <div className="wrap-item wrap-item-popular">
      <span className="label">Popular!</span>
      {children}
    </div>
  )
}

// Пропсы для Article (статья)
interface ArticleProps {
  title: string // Заголовок статьи
  views: number // Количество прочтений
}

// Компонент Article: Отображает статью с заголовком и счётчиком прочтений
const Article: React.FC<ArticleProps> = ({ title, views }) => {
  return (
    <div className="item item-article">
      <h3>
        <a href="#">{title}</a> {/* href="#" — заглушка для ссылки */}
      </h3>
      <p className="views">Прочтений: {views}</p>
    </div>
  )
}

// Пропсы для Video (видео)
interface VideoProps {
  url: string // URL видео (iframe src)
  views: number // Количество просмотров
}

// Компонент Video: Отображает видео с iframe и счётчиком просмотров
const Video: React.FC<VideoProps> = ({ url, views }) => {
  return (
    <div className="item item-video">
      <iframe
        src={url}
        allow="autoplay; encrypted-media"
        allowFullScreen
      ></iframe>
      <p className="views">Просмотров: {views}</p>
    </div>
  )
}

// Пропсы для List (список элементов)
interface ListProps {
  list: ListItem[] // Массив элементов списка
}

// Компонент List: Рендерит список элементов, применяя HOC для New/Popular
// Здесь будет логика HOC: если views < 100 — New, >= 1000 — Popular, иначе просто элемент
const List: React.FC<ListProps> = ({ list }) => {
  return list.map((item, index) => {
    // Логика для определения обёртки (HOC будет здесь реализован)
    // Пока рендерим базово; в решении добавим HOC для оборачивания
    switch (item.type) {
      case 'video':
        return <Video key={index} {...(item as VideoProps)} />
      case 'article':
        return <Article key={index} {...(item as ArticleProps)} />
      default:
        return null // Fallback, если тип неизвестен
    }
  })
}

// Основной компонент BlockIllumination
const BlockIllumination: React.FC = () => {
  // Данные списка (соответствуют интерфейсу ListItem)
  const list: ListItem[] = [
    {
      type: 'video',
      url: 'https://www.youtube.com/embed/rN6nlNC9WQA?rel=0&controls=0&showinfo=0',
      views: 50, // < 100 → New
    },
    {
      type: 'video',
      url: 'https://www.youtube.com/embed/dVkK36KOcqs?rel=0&controls=0&showinfo=0',
      views: 12, // < 100 → New
    },
    {
      type: 'article',
      title: 'Невероятные события в неизвестном поселке...',
      views: 175, // 100-999 → без обёртки
    },
    {
      type: 'article',
      title: 'Секретные данные были раскрыты!',
      views: 1532, // >= 1000 → Popular
    },
    {
      type: 'video',
      url: 'https://www.youtube.com/embed/TKmGU77INaM?rel=0&controls=0&showinfo=0',
      views: 4253, // >= 1000 → Popular
    },
    {
      type: 'article',
      title: 'Кот Бегемот обладает невероятной...',
      views: 12, // < 100 → New
    },
  ]

  return <List list={list} />
}

export default BlockIllumination
