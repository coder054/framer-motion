import { motion } from "motion/react";
import { useState } from "react";

export default function Foo() {
  const [x, setX] = useState(100);

  const [duration, setDuration] = useState(1);

  const increaseX = () => {
    setX((v) => v + 100);
  };
  const setRandomDuration = () => {
    // setDuration((v) => v + 1);
    setDuration(Math.ceil(Math.random() * 3));
  };
  return (
    <motion.div
      animate={{ x: x }}
      transition={{ duration: duration }}
      className="bg-amber-200 size-40"
      onClick={() => {
        increaseX();
        setRandomDuration();
      }}
    >
      aaa
    </motion.div>
  );
}
