import { motion, type MotionProps } from "framer-motion";
import { twMerge } from "tailwind-merge";

type BlockProps = {
    className?: string;
} & MotionProps;

const Block = ({ className, ...rest }: BlockProps) => {
    return (
        <motion.div
        variants={{
            initial: {
            scale: 0.97,
            y: 24,
            opacity: 0,
            },
            animate: {
            scale: 1,
            y: 0,
            opacity: 1,
            },
        }}
        transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
        }}
        className={twMerge(
            "col-span-4 rounded-xl border border-gold/20 bg-primary p-6 md:p-8 shadow-[inset_0_1px_0_rgb(227_213_166/0.06)]",
            className
        )}
        {...rest}
        />
    );
};

export default Block;