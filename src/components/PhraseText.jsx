// 只在「，」「、」與空格後面換行，避免中文詞語被拆到兩行
export default function PhraseText({ children }) {
  return children.split(/(?<=[，、 ])/).map((phrase) => (
    <span key={phrase} style={{ display: "inline-block" }}>
      {phrase}
    </span>
  ));
}
