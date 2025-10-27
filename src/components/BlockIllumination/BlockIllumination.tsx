// src/components/BlockIllumination/BlockIllumination.tsx

import type { FC, ReactNode } from 'react'
import withHighlight from './withHighlight'

interface ListItem {
  type: 'video' | 'article'
  url?: string
  title?: string
  views: number
}

interface ListProps {
  list: ListItem[]
}

interface WrapProps {
  children: ReactNode // children — JSX-элемент или компонент, который оборачивается
}

export const New: React.FC<WrapProps> = ({ children }) => {
  return (
    <div className="wrap-item wrap-item-new">
      <span className="label">New!</span>
      {children}
    </div>
  )
}

export const Popular: React.FC<WrapProps> = ({ children }) => {
  return (
    <div className="wrap-item wrap-item-popular">
      <span className="label">Popular!</span>
      {children}
    </div>
  )
}

export const Standart: FC<WrapProps> = ({ children }) => {
  return <div className="wrap-item wrap-item-standart">{children}</div>
}

interface ArticleProps {
  title: string
  views: number
}

const Article: React.FC<ArticleProps> = ({ title, views }) => {
  return (
    <div className="item item-article">
      <h3>
        <a href="#">{title}</a>
      </h3>
      <p className="views">Прочтений: {views}</p>
    </div>
  )
}

interface VideoProps {
  url: string
  views: number
}

const Video: FC<VideoProps> = ({ url, views }) => {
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

// Применяем HOC к Video и Article
const HighlightedVideo = withHighlight(Video)
const HighlightedArticle = withHighlight(Article)

const List: FC<ListProps> = ({ list }) => {
  return (
    <>
      {list.map((item, index) =>
        item.type === 'video' ? (
          <HighlightedVideo key={index} url={item.url!} views={item.views} />
        ) : (
          <HighlightedArticle
            key={index}
            title={item.title!}
            views={item.views}
          />
        )
      )}
    </>
  )
}

const BlockIllumination: FC = () => {
  const list: ListItem[] = [
    {
      type: 'article',
      title: 'Невероятные события в неизвестном поселке...',
      views: 175,
    },
    {
      type: 'article',
      title: 'Секретные данные были раскрыты!',
      views: 1532,
    },
    {
      type: 'video',
      url: 'https://www.youtube.com/embed/rN6nlNC9WQA?rel=0&amp;controls=0&amp;showinfo=0',
      views: 50,
    },
    {
      type: 'video',
      url: 'https://www.youtube.com/embed/dVkK36KOcqs?rel=0&amp;controls=0&amp;showinfo=0',
      views: 12,
    },
    {
      type: 'video',
      url: 'https://www.youtube.com/embed/TKmGU77INaM?rel=0&amp;controls=0&amp;showinfo=0',
      views: 4253,
    },
    {
      type: 'article',
      title: 'Кот Бегемот обладает невероятной...',
      views: 12,
    },
  ]

  return <List list={list} />
}

export default BlockIllumination
