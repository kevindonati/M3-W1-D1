import "./App.css"
import ButtonComponent from "./components/ButtonComponent"
import ImageComponent from "./components/ImageComponent"

function App() {
  return (
    <>
      <ButtonComponent nome="prova"></ButtonComponent>
      <ButtonComponent nome="prova 2"></ButtonComponent>
      <ImageComponent
        src="https://i.pinimg.com/736x/a1/c9/4f/a1c94f4f4838d5f6c2184f7b762c705e.jpg"
        alt="foto pikachu"
      ></ImageComponent>
    </>
  )
}

export default App
