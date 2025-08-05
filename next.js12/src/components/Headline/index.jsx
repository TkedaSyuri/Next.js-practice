import HeadStyles from "src/components/Headline//Headline.module.css";









export const Headline = (props) => {
  return (
    <div>
      <h1 className={HeadStyles.title}>{props.page} Page</h1>
      <p className={HeadStyles.code}>アイテムの数は{props.children}個です</p>
      <button onClick={props.handleReduce}>減らす(ヘッダー)</button>
    </div>
  );
};
