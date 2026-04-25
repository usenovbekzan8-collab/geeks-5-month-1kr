import { Button } from "antd";
import { useState } from "react" 

export const Quiz = ({ question, options, correctAnswer }) => {
  const [result, setResult] = useState(null); 
  

  const handleClick = (option) => {
    if (option === correctAnswer) {
      setResult(true);
    } else {
      setResult(false);
    }
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <h2>{question}</h2>
      </div>

      <div
        style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}      
      >
        {options.map((option, index) => (
          <Button
            key={index}
            onClick={() => handleClick(option)}
            style={{ display: "block", margin: "5px 0", }}
            type="primary"
          >
            {option}
          </Button>
        ))}
      </div >

      <div 
         style={{ display: "flex", alignItems: "center", justifyContent: "center"}}
      >

        {result === true && (
            <p style={{ color: "green" }}>ПРАВИЛЬНО!</p>
        )}

      {result === false && (
            <p style={{ color: "red" }}>НЕПРАВИЛЬНО!</p>
      )}

      </div>
    </div>
  )
}