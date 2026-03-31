import React from 'react'
import Counter from './components/Counter'
import Focus from './components/Focus'
import CustomHook from './components/CustomHook';
import Hoc from './components/Hoc';
import Button from './components/Button';
import Auth from './components/Auth';

const App = () => {
const { value, toggle } = CustomHook();
const AlertButton = Hoc(Button);
const { isLoggedIn, login, logout } = Auth();


  return (
    <>
    <Counter/>
    <Focus/>
    <div style={{ textAlign: "center", marginTop: "50px" }}>
     <h2>Custom Hook Toggle</h2>

      <button   className="bg-amber-300 text-gray-800  p-1 rounded" onClick={toggle}>
        {value ? "Hide Text" : "Show Text"}
      </button>

      {value && <p>This is reusable logic using custom hook!</p>}

           <br/>
           <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Simple HOC Alert</h2>

          <AlertButton />
           </div>
           <br/>
           <div>
      <h2>Simple Auth</h2>

      {isLoggedIn ? (
        <>
          <h3>Welcome User ✅</h3>
          <button className="bg-amber-300 text-gray-800  p-1 rounded" onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <h3>Please Login ❌</h3>
          <button  className="bg-amber-300 text-gray-800  p-1 rounded" onClick={login}>Login</button>
        </>
      )}
    </div>
           
      
      </div>
    </>
  )
}

export default App
