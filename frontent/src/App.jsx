
import { useState } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import CodeEditor from "react-simple-code-editor"
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight"
import "highlight.js/styles/github-dark.css"
import axios from 'axios'
import './App.css'

const Editor = CodeEditor.default || CodeEditor

function App() {

   console.log("Editor:", typeof Editor)
  console.log("Markdown:", typeof Markdown)
  console.log("rehypeHighlight:", typeof rehypeHighlight)

  const [code, setCode] = useState(`function sum() {
  return 1 + 1
}`)

  const [review, setReview] = useState("")
  const [loading, setLoading] = useState(false)

  async function reviewCode() {

    try {
      setLoading(true)

      const response = await axios.post(
        'http://localhost:3000/ai/get-review',
        { code }
      )

      setReview(response.data)

    } catch (error) {
      console.log(error)
      setReview("Something went wrong. Please try again.")

    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <div className="left">

        <div className="code">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={code =>
              prism.highlight(
                code,
                prism.languages.javascript,
                "javascript"
              )
            }
            padding={10}
            style={{
              fontFamily: '"Fira Code", monospace',
              fontSize: 16,
              height: "100%",
              width: "100%"
            }}
          />
        </div>

        <button
          onClick={reviewCode}
          className="review"
          disabled={loading}
        >
          {loading ? "Reviewing..." : "Review"}
        </button>

      </div>

      <div className="right">
        <Markdown rehypePlugins={[rehypeHighlight]}>
          {review}
        </Markdown>
      </div>

    </main>
  )
}

export default App

