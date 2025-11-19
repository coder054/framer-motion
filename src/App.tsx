import { motion, useScroll } from "motion/react";
import { useState } from "react";

export default function Foo() {
  const [isOn, setIsOn] = useState(false);

  const toggleSwitch = () => setIsOn(!isOn);
  const { scrollYProgress } = useScroll();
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
    <>
      <motion.div
        initial={{
          x: 50,
        }}
        // initial={false} // initial has 3 cases: false, undefined, and customized value
        animate={{
          x: x,
          transition: {
            duration: duration, // the value here will override the value of outside transition duration
          },
        }}
        transition={{ duration: 0.5 }} // transition have good default, we can just use the default by commented this line
        whileHover={{
          scale: 1.1,
        }}
        whileTap={{
          scale: 0.95,
        }}
        onHoverStart={() => {
          console.log("hover started");
        }}
        className="bg-amber-200 size-40"
        onClick={() => {
          increaseX();
          setRandomDuration();
        }}
      >
        aaa
      </motion.div>
      <div className="h-[1200px] "></div>
      <motion.div
        initial={{ backgroundColor: "rgb(0, 255, 0)", opacity: 0 }}
        whileInView={{ backgroundColor: "rgb(255, 0, 0)", opacity: 1 }}
        transition={{
          duration: 2,
        }}
        className="size-50"
      />{" "}
      <motion.div
        style={{
          scaleX: scrollYProgress,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          originX: 0,
          backgroundColor: "#ff0088",
        }}
      >
        {scrollYProgress}
      </motion.div>
      <div className=" ">
        <button
          className="toggle-container"
          style={{
            border: "1px solid black",
            width: 100,
            height: 50,
            backgroundColor: "var(--hue-3-transparent)",
            borderRadius: 50,
            cursor: "pointer",
            display: "flex",
            padding: 10,
            justifyContent: isOn ? "flex-start" : "flex-end",
          }}
          onClick={toggleSwitch}
        >
          <motion.div
            className="toggle-handle"
            style={{
              width: 50,
              height: 50,
              backgroundColor: "#9911ff",
              borderRadius: "50%",
            }}
            layout
            transition={{
              type: "spring",
              visualDuration: 0.2,
              bounce: 0.2,
            }}
          />
        </button>
      </div>
    </>
  );
}
