import { useState } from "react";

function ArticleItem({ article, onClickRemove }) {
  const [isOpened, setIsOpened] = useState(false);

  const onClickToggle = () => {
    setIsOpened(!isOpened);
  };

  return (
    <li>
      <a
        href={`#${article.id}`}
        title="Toggle Summary"
        onClick={(e) => {
          e.preventDefault();
          onClickToggle();
        }}
      >
        {article.title}
      </a>
      <button onClick={() => onClickRemove(article.id)}>×</button>
      <p style={{ display: isOpened ? "block" : "none" }}>{article.summary}</p>
    </li>
  );
}

export default ArticleItem;