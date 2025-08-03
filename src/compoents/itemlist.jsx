import { OneItem } from "./oneitem";
export function ItemList({items}){
   
   // let message=fruits.length==0 && <h3> No Fruits Found</h3>
    return (
        <>
        <div>
        <ul>
        {
          items.map((item)=><OneItem key={item} item={item} />)
        }
        </ul>
        </div>
        </>
    );
}