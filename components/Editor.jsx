import React from 'react'
import TopNav from './TopNav'

export default function Editor (props) {
  const { text, setText } = props
  return (
    <section className='notes-container'>
      {/**one more way of propagating/sending props to children compn=onent */}
      {/**Using Spread operator ...props */}
      <TopNav {...props} />

      <textarea
        value={text}
        onChange={e => {
          console.log('Text is: ', e.target.value)

          setText(e.target.value)
        }}
        placeholder='Enter Notes Here.... Add # to a word/sentence to make it a Heading. Add ## to make it a Side-Heading'
      />
    </section>
  )
}
