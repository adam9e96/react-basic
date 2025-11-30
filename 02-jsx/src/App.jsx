import { useState } from 'react'
import './toggle.css';

function App() {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(count + 1);
  }
  function handleClickMinus() {
    setCount(count - 1);
  }
  const [text, setText] = useState('');
  function handleChange(e) {
    setText(e.target.value);
  }
  const [isOn, setIsOn] = useState(false);
  function handleToggle(e){
    setIsOn(e.target.checked);
  }
  return (
    <>


<div>
  <h1> React useState 연습</h1>
  <p> count: {count} </p>
  <button onClick={handleClick}>+1 버튼</button>
  <button onClick={handleClickMinus}>-1 버튼</button>
</div>
<div>
  <input type="text" onChange={handleChange} />
  <p> 실시간 텍스트 출력</p>
  <p> {text}</p>
</div>
<div>
  <h1> React useState 연습 - ON/OFF</h1>
  <div>
    <h2>체크박스 ON/OFF</h2>
    <input type="checkbox" onChange={handleToggle} />
    <p> 현재 상태 : { isOn ? "ON" : "OFF" }</p>
  </div>
  <div className="container">
      <h1>스위치 버튼 ON/OFF</h1>

      <div className="switch" onClick={handleToggle}>
        <div className={`toggle ${isOn ? "on" : ""}`}></div>
      </div>

      <p>현재 상태: {isOn ? "ON" : "OFF"}</p>
    </div>
  
</div>

</>
  );
}

export default App
