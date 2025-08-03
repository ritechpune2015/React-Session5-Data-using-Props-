
import { PropDemo } from './compoents/propex'
import { ItemList } from './compoents/itemlist'
import { Message} from './compoents/message';
import { Container } from './compoents/container';
function App() {
   let fruits =['Apple','Mango','Kiwi','Orange','Grapes'];
   let tech=['C#','VB','F#','ASP.NET','DB'];

  return (
    <>
    
     <Container>
       <h1> Fruit List </h1>
     <Message count={fruits.length} />
     <ItemList items={fruits} />
     </Container>
     
     <Container>
      <h1> Tech List </h1>
     <Message count={tech.length} />
     <ItemList items={tech} />
     </Container>
    <hr />
     <Container>
      <PropDemo cname="RI-TECH" email="contact@ritechpune.com" />
     </Container>
    </>
  )
}

export default App
