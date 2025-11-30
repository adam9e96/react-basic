import { useState } from 'react'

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
</>
  );
}

export default App
