import React from 'react'
import TopNav from './TopNav'
import Markdown from 'markdown-to-jsx'

export default function MDX (props) {
  const md = `# this is a header 1
## this is a header 2

hello world
[click me] (https://www.google.com)
    `

  const { text } = props

  return (
    <section className='mdx-container'>
      <TopNav {...props} />

      <article>
        <Markdown>{text.trim()}</Markdown>
      </article>
    </section>
  )
}
