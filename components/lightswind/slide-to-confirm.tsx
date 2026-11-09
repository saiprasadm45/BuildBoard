
"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  motion,
  useAnimation,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SlideToConfirmProps {
  text?: string;
  successText?: string;
  onConfirm: () => Promise<void> | void;
  width?: number;
  height?: number;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  success?: boolean;
  resetKey?: string | number;
}

export function SlideToConfirm({
  text = "Slide to confirm",
  successText = "Confirmed",
  onConfirm,
  width = 320,
  height = 56,
  className,
  disabled = false,
  loading = false,
  success = false,
  resetKey,
}: SlideToConfirmProps) {
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");

  const containerRef = useRef<HTMLDivElement>(null);
  const trackWidth = width - height;
  const thumbSize = height - 8;

  const x = useMotionValue(0);
  const controls = useAnimation();

  const textOpacity = useTransform(
    x,
    [0, trackWidth * 0.5],
    [1, 0]
  );

  const bgWidth = useTransform(
    x,
    [0, trackWidth],
    [height, width]
  );

  // Sync slider with the actual server action state.
  useEffect(() => {
    if (success) {
      setState("success");
      controls.start({
        x: trackWidth,
        transition: { type: "spring", stiffness: 400, damping: 30 },
      });
    } else if (loading) {
      setState("loading");
    } else {
      setState("idle");
      x.set(0);
      controls.start({ x: 0 });
    }
  }, [loading, success, resetKey, controls, x, trackWidth]);

  const handleDragEnd = async () => {
    if (disabled || state !== "idle") return;

    if (x.get() >= trackWidth * 0.9) {
      setState("loading");

      controls.start({
        x: trackWidth,
        transition: {
          type: "spring",
          stiffness: 400,
          damping: 30,
        },
      });

      try {
        await onConfirm();
      } catch (error) {
        console.error("Slide confirmation failed:", error);
        setState("idle");
        x.set(0);
        controls.start({ x: 0 });
      }
    } else {
      controls.start({
        x: 0,
        transition: { type: "spring", stiffness: 400, damping: 30 },
      });
    }
  };

  const isDisabled = disabled || loading || success;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-full border bg-muted select-none",
        success && "border-green-500/50",
        isDisabled && !success && "opacity-80",
        className
      )}
      style={{
        width: "100%",
        maxWidth: width,
        height,
      }}
    >
      {/* Background */}
      <motion.div
        className="absolute left-0 top-0 h-full rounded-full"
        style={{
          width: success ? width : bgWidth,
          backgroundColor: success ? "#22c55e" : "var(--primary)",
          opacity: success ? 0.1 : 0.05,
        }}
      />

      {/* Slider text */}
      <motion.span
        className={cn(
          "absolute z-0 text-sm font-medium",
          success
            ? "text-green-600 dark:text-green-400"
            : "text-muted-foreground"
        )}
        style={{
          opacity: state === "idle" ? textOpacity : 0,
        }}
      >
        {text}
      </motion.span>

      {/* Success text */}
      <motion.span
        className="absolute z-0 text-sm font-medium text-green-600 dark:text-green-400"
        animate={{
          opacity: success ? 1 : 0,
          y: success ? 0 : 10,
        }}
        transition={{ duration: 0.3 }}
      >
        {successText}
      </motion.span>

      {/* Draggable thumb */}
      <motion.div
        drag={!isDisabled ? "x" : false}
        dragConstraints={{ left: 0, right: trackWidth }}
        dragElastic={0.05}
        dragMomentum={false}
        onDragEnd={handleDragEnd}
        className={cn(
          "absolute left-1 z-10 flex items-center justify-center rounded-full bg-background shadow-md",
          !isDisabled && "cursor-grab active:cursor-grabbing"
        )}
        initial={false}
        whileTap={{ scale: !isDisabled ? 0.95 : 1 }}
        animate={
          success
            ? {
                x: trackWidth,
                backgroundColor: "#22c55e",
                color: "white",
              }
            : controls
        }
        style={{
          width: thumbSize,
          height: thumbSize,
          x,
        }}
      >
        {/* Arrow */}
        <motion.div
          animate={{
            scale: state === "idle" ? 1 : 0,
            opacity: state === "idle" ? 1 : 0,
          }}
          className="absolute"
        >
          <ArrowRight className="h-5 w-5 opacity-70" />
        </motion.div>

        {/* Loading spinner */}
        <motion.div
          animate={{
            scale: state === "loading" ? 1 : 0,
            opacity: state === "loading" ? 1 : 0,
          }}
          className="absolute flex h-full w-full items-center justify-center"
        >
          <div className="relative h-5 w-5">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute left-[9px] top-0 h-[5.5px] w-[1.8px] rounded-full bg-foreground"
                style={{
                  rotate: i * 30,
                  transformOrigin: "center 10px",
                }}
                animate={{ opacity: [0.15, 1, 0.15] }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  delay: i * 0.091,
                  ease: "linear",
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Success check */}
        <motion.div
          animate={{
            scale: success ? 1 : 0,
            opacity: success ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="absolute text-white"
        >
          <Check className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </div>
  );
}


// "use client";

// import React, { useState, useRef } from "react";
// import { motion, useAnimation, useMotionValue, useTransform } from "framer-motion";
// import { ArrowRight, Check } from "lucide-react";
// import { cn } from "@/lib/utils";

// interface SlideToConfirmProps {
//   /** Text to show before sliding */
//   text?: string;
//   /** Text to show after confirming */
//   successText?: string;
//   /** Async callback fired when slide completes */
//   onConfirm: () => Promise<void> | void;
//   /** Width of the component */
//   width?: number;
//   /** Height of the component */
//   height?: number;
//   /** Additional classes for the container */
//   className?: string;

//   disabled?: boolean;
// }

// export function SlideToConfirm({
//   text = "Slide to confirm",
//   successText = "Confirmed",
//   onConfirm,
//   width = 320,
//   height = 56,
//   className,
//   disabled = false,
// }: SlideToConfirmProps) {
//   const [state, setState] = useState<"idle" | "loading" | "success">("idle");
//   const containerRef = useRef<HTMLDivElement>(null);
//   const trackWidth = width - height; // Total drag distance
//   const thumbSize = height - 8; // Margin inside
  
//   const x = useMotionValue(0);
//   const controls = useAnimation();

//   // Opacity of the text fades out as you drag
//   const textOpacity = useTransform(x, [0, trackWidth * 0.5], [1, 0]);
//   // Background gradient progresses as you drag
//   const bgWidth = useTransform(x, [0, trackWidth], [height, width]);

//   const handleDragEnd = async () => {
//     if (state !== "idle") return;

//     if (x.get() >= trackWidth * 0.9) {
//       // Completed drag
//       controls.start({ x: trackWidth, transition: { type: "spring", stiffness: 400, damping: 30 } });
//       setState("loading");

//       try {
//         await onConfirm();
//         setState("success");
//       } catch (error) {
//         // If error, reset
//         setState("idle");
//         controls.start({ x: 0, transition: { type: "spring", stiffness: 400, damping: 30 } });
//       }
//     } else {
//       // Reset if not fully dragged
//       controls.start({ x: 0, transition: { type: "spring", stiffness: 400, damping: 30 } });
//     }
//   };

//   const handleReset = () => {
//     if (state === "success") {
//       setState("idle");
//       x.set(0);
//       controls.start({ x: 0 });
//     }
//   };

//   return (
//     <div
//       ref={containerRef}
//       className={cn(
//         "relative flex items-center justify-center overflow-hidden rounded-full border bg-muted select-none",
//         state === "success" ? "cursor-pointer border-green-500/50" : "",
//         className
//       )}
//       style={{
//         width,
//         height,
//       }}
//       onClick={handleReset}
//     >
//       {/* Background fill transitioning to green on success */}
//       <motion.div
//         className="absolute left-0 top-0 h-full rounded-full"
//         style={{
//           width: state === "success" ? width : bgWidth,
//           backgroundColor: state === "success" ? "#22c55e" : "var(--primary)",
//           opacity: state === "success" ? 0.1 : 0.05,
//         }}
//         animate={{ width: state === "success" ? width : undefined }}
//         transition={{ duration: 0.3 }}
//       />

//       {/* Main Text */}
//       <motion.span
//         className={cn(
//           "absolute font-medium text-sm z-0",
//           state === "success" ? "text-green-600 dark:text-green-400" : "text-muted-foreground"
//         )}
//         style={{ opacity: state === "idle" ? textOpacity : 0 }}
//       >
//         {text}
//       </motion.span>

//       {/* Success Text */}
//       <motion.span
//         className="absolute font-medium text-sm z-0 text-green-600 dark:text-green-400"
//         initial={{ opacity: 0, y: 10 }}
//         animate={{
//           opacity: state === "success" ? 1 : 0,
//           y: state === "success" ? 0 : 10
//         }}
//         transition={{ duration: 0.3, delay: 0.1 }}
//       >
//         {successText}
//       </motion.span>

//       {/* Draggable Thumb */}
//       <motion.div
//         drag={state === "idle" ? "x" : false}
//         dragConstraints={{ left: 0, right: trackWidth }}
//         dragElastic={0.05}
//         dragMomentum={false}
//         onDragEnd={handleDragEnd}
//         className={cn(
//           "absolute left-1 z-10 flex cursor-grab items-center justify-center rounded-full bg-background shadow-md active:cursor-grabbing",
//           state !== "idle" && "cursor-default"
//         )}

//         initial={false}
//         whileTap={{ scale: state === "idle" ? 0.95 : 1 }}
//         animate={state === "success" ? { x: trackWidth, backgroundColor: "#22c55e", color: "white" } : controls}
//         style={{
//           width: thumbSize,
//           height: thumbSize,
//           x,
//         }}
//       >
//         <motion.div
//           animate={{
//             rotate: state === "loading" ? 360 : 0,
//             scale: state === "idle" ? 1 : 0,
//             opacity: state === "idle" ? 1 : 0,
//           }}
//           transition={{ duration: 0.2 }}
//           className="absolute"
//         >
//           <ArrowRight className="h-5 w-5 opacity-70" />
//         </motion.div>

//         <motion.div
//           animate={{
//             scale: state === "loading" ? 1 : 0,
//             opacity: state === "loading" ? 1 : 0,
//           }}
//           transition={{ duration: 0.2 }}
//           className="absolute flex h-full w-full items-center justify-center"
//         >
//           {/* Refined macOS Style Spinner (12 Spokes) */}
//           <div className="relative h-[20px] w-[20px]">
//             {[...Array(12)].map((_, i) => (
//               <motion.span
//                 key={i}
//                 className="absolute left-[9px] top-0 h-[5.5px] w-[1.8px] rounded-full bg-foreground"
//                 style={{
//                   rotate: i * 30,
//                   transformOrigin: "center 10px",
//                 }}
//                 animate={{
//                   opacity: [0.15, 1, 0.15],
//                 }}
//                 transition={{
//                   duration: 1.1,
//                   repeat: Infinity,
//                   delay: i * 0.091,
//                   ease: "linear",
//                 }}
//               />
//             ))}
//           </div>
//         </motion.div>

//         <motion.div
//           animate={{
//             scale: state === "success" ? 1 : 0,
//             opacity: state === "success" ? 1 : 0,
//           }}
//           transition={{ type: "spring", stiffness: 300, damping: 20 }}
//           className="absolute text-white"
//         >
//           <Check className="h-5 w-5" />
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// }
