
import LinksStyles from "src/components/Links/Links.module.css";




export const Links=(props)=> {
 
  return (
    <div className={LinksStyles.grid}>
      {props.items.map((item) => {
        return (
          <a key={item.href} href={item.href} className={LinksStyles.card}>
            <h2 className={LinksStyles.title}>{item.title}</h2>
            <p className={LinksStyles.description}>{item.description}</p>
          </a>
        );
      })}
    </div>
  );
}
