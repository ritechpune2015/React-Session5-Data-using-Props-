import styles from './Container.module.css'
export function Container(props)
{
 return(
    <div className={styles.box}>
      {props.children}
    </div>
 );    
}