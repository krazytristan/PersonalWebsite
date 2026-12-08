import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

/**
 * <ScrollReveal>
 * Viewport-triggered GPU-composited entrance animation
 * opacity: 0, y: 24 -> 1, 0 with custom cubic-bezier [0.22, 1, 0.36, 1]
 */
export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.55,
  y = 24,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * <SpotlightCard>
 * Elevated glassmorphism card with mouse-coordinate radial gradient spotlight
 * following the cursor across card surfaces and borders.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(139, 92, 246, 0.18)",
  borderSpotlightColor = "rgba(167, 139, 250, 0.45)",
  onClick,
  as = "div",
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;
  const borderBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${borderSpotlightColor}, transparent 75%)`;

  const Component = motion[as] || motion.div;

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(-1000);
        mouseY.set(-1000);
      }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl glass-card border border-brand-border backdrop-blur-md transition-colors duration-300 ${className}`}
      {...props}
    >
      {/* Inner 1px specular top highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C4B5FD]/30 to-transparent z-10"
        aria-hidden
      />

      {/* Mouse-tracking radial spotlight on surface */}
      {!reduceMotion && (
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 z-0"
          style={{
            background: spotlightBg,
            opacity: isHovered ? 1 : 0,
          }}
          aria-hidden
        />
      )}

      {/* Mouse-tracking radial border glow */}
      {!reduceMotion && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] transition-opacity duration-300 z-0"
          style={{
            background: borderBg,
            opacity: isHovered ? 1 : 0,
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
          aria-hidden
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}

/**
 * <MagneticButton>
 * Subtle cursor-pull physics and tactile spring press (stiffness: 400, damping: 25)
 * Supports rendering as <button> or <a> via `href`.
 */
export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  strength = 0.28,
  type = "button",
  disabled = false,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 400, damping: 25 });
  const springY = useSpring(y, { stiffness: 400, damping: 25 });

  const handleMouseMove = (e) => {
    if (reduceMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const motionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: reduceMotion ? undefined : { x: springX, y: springY },
    whileHover: reduceMotion || disabled ? undefined : { scale: 1.025 },
    whileTap: reduceMotion || disabled ? undefined : { scale: 0.96 },
    transition: { type: "spring", stiffness: 400, damping: 25 },
    className,
    onClick,
    ...props,
  };

  if (href) {
    return (
      <motion.a href={href} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} disabled={disabled} {...motionProps}>
      {children}
    </motion.button>
  );
}
