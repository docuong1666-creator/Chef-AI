import ReactMarkdown from "react-markdown"

export default function AIRecipe(props) {
    return (
        <section>
            <h2>Chef AI Recommends:</h2>
            <article className="suggested-recipe-container" aria-live="polite">
                <ReactMarkdown>{props.recipe}</ReactMarkdown>
            </article>
        </section>
    )
}