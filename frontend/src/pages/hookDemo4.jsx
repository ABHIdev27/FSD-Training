import { createContext, useContext, useState } from "react";


//1) create context 
const UserNameContext = createContext()

function HookDemo4() {
    const [name, setName] = useState("Abhishek")

  return (
    // providing context
    <>
      <UserNameContext.Provider value={{name, setName}}>
        <h1>Hook Demo 4</h1>
        {name}
        <CompA/>
      </UserNameContext.Provider>
    </>
  );
}
export default HookDemo4;

function CompA(props) {
  return (
    <>
      <h4>Component A</h4>
      <CompB/>
    </>
  );
}
function CompB(props) {
    //2) use context
    const {name, setName} = useContext(UserNameContext);
  return (
    <>
      <h4>Component B</h4>
      Name: {name}
      <button onClick={() => setName("Gracu")}>Change Name</button>
    </>
  );
}
