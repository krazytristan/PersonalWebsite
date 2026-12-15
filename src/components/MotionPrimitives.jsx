import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

/**
 * <PageTransition>
 * Standardized route wrapper for fluid multi-page entry/exit animations
 * with smooth vertical slide + blur/fade transitions.
 */
export function PageTransition({ children, className = "" }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * <ScrollReveal>
 * Masked upward entrance (opacity: 0, y: 28 -> 1, 0) with custom cubic-bezier [0.22, 1, 0.36, 1]
 * and viewport={{ once: true, margin: "-60px" }}.
 */
export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.6,
  y = 28,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.15, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.06 }}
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

export const FadeInUp = ScrollReveal;

export function StaggerContainer({
  children,
  staggerDelay = 0.08,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.06 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * <SpotlightCard>
 * Real-time cursor-tracking radial gradient illuminating both card surface
 * and 1px border on hover, with multi-layered glassmorphism.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(var(--brand-primary-rgb), 0.09)",
  borderSpotlightColor = "rgba(var(--brand-primary-rgb), 0.36)",
  onClick,
  as = "div",
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const [isHovered, setIsHovered] = useState(false);

  const isCoarsePointer = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  const handleMouseMove = (e) => {
    if (reduceMotion || isCoarsePointer() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 74%)`;
  const borderBg = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, ${borderSpotlightColor}, transparent 74%)`;

  const Component = motion[as] || motion.div;

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (!isCoarsePointer()) setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(-1000);
        mouseY.set(-1000);
      }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl glass-card border border-brand-border transition-[border-color,background-color,box-shadow,transform] duration-300 ${className}`}
      {...props}
    >
      {/* Subtle 1px silver specular top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent z-10"
        aria-hidden
      />

      {/* Mouse-tracking soft silver radial sheen */}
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

      {/* Controlled silver border illumination */}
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

export const CardSpotlight = SpotlightCard;

/**
 * <MagneticButton>
 * Cursor-attraction pull physics and crisp spring press feedback (stiffness: 420, damping: 24).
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
  const springX = useSpring(x, { stiffness: 420, damping: 24 });
  const springY = useSpring(y, { stiffness: 420, damping: 24 });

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
    transition: { type: "spring", stiffness: 420, damping: 24 },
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

/**
 * <TiltCard>
 * Smooth 3D rotateX/rotateY spring tilt on pointer move.
 */
export function TiltCard({
  children,
  className = "",
  wrapperClassName = "",
  maxTilt = 6,
  hoverElevation = true,
}) {
  const reduceMotion = useReducedMotion();
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);

  const rotateX = useSpring(useTransform(ty, [-180, 180], [maxTilt, -maxTilt]), {
    stiffness: 170,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(tx, [-180, 180], [-maxTilt, maxTilt]), {
    stiffness: 170,
    damping: 24,
  });

  const isCoarsePointer = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  const handleMouseMove = (e) => {
    if (reduceMotion || isCoarsePointer()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    tx.set(e.clientX - rect.left - rect.width / 2);
    ty.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    tx.set(0);
    ty.set(0);
  };

  const hasFullHeight = className.includes("h-full");

  return (
    <div
      className={`perspective-[1200px] ${hasFullHeight ? "h-full" : ""} ${wrapperClassName}`}
    >
      <motion.div
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={
          !reduceMotion && hoverElevation
            ? { y: -3, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }
            : undefined
        }
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * <ImageReveal>
 * Smooth GPU-composited clip-path & subtle scale reveal for project screenshots and portraits.
 */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(8% 0% 0% 0%)", opacity: 0.2, scale: 1.04 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.06 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
